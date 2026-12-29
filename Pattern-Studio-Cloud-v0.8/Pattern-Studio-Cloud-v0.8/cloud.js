import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://jqgfgrjgnwtdivwvbdde.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_kKwx6YbwARlCcM62y4eyVg_kzJ3j3TR";
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const $ = (id) => document.getElementById(id);
const status = (message) => { $("accountStatus").textContent = message; };
let currentUser = null;

function projectSnapshot() {
  if (typeof window.getPatternStudioState !== "function") {
    throw new Error("The drafting workspace has not finished loading. Refresh and try again.");
  }
  return window.getPatternStudioState();
}

function renderAuth(user) {
  currentUser = user || null;
  $("signInBtn").hidden = !!user;
  $("signUpBtn").hidden = !!user;
  $("signOutBtn").hidden = !user;
  $("authEmail").hidden = !!user;
  $("authPassword").hidden = !!user;
  status(user ? `Signed in as ${user.email}` : "Not signed in");
}

async function refreshSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  renderAuth(data.session?.user || null);
}

$("signUpBtn").addEventListener("click", async () => {
  const email = $("authEmail").value.trim();
  const password = $("authPassword").value;
  if (!email || password.length < 6) return status("Enter an email and a password of at least 6 characters.");
  status("Creating account…");
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return status(error.message);
  if (data.session) {
    renderAuth(data.user);
    status("Account created and signed in.");
  } else {
    status("Account created. Check your email to confirm, then sign in.");
  }
});

$("signInBtn").addEventListener("click", async () => {
  const email = $("authEmail").value.trim();
  const password = $("authPassword").value;
  if (!email || !password) return status("Enter your email and password.");
  status("Signing in…");
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return status(error.message);
  renderAuth(data.user);
});

$("signOutBtn").addEventListener("click", async () => {
  const { error } = await supabase.auth.signOut();
  if (error) return status(error.message);
  renderAuth(null);
});

$("cloudSaveBtn").addEventListener("click", async () => {
  if (!currentUser) return status("Sign in before saving to the cloud.");
  try {
    const project = projectSnapshot();
    const name = `${project.category} · ${project.style}`;
    status("Saving project to your private cloud workspace…");
    const { error } = await supabase.from("projects").insert({
      user_id: currentUser.id,
      name,
      garment_type: project.category,
      project_data: project
    });
    if (error) throw error;
    status("Cloud save complete. Your project is stored in your account.");
  } catch (error) {
    status(`Could not save: ${error.message}`);
  }
});

$("cloudLoadBtn").addEventListener("click", async () => {
  if (!currentUser) return status("Sign in before loading cloud projects.");
  status("Looking for your latest cloud project…");
  const { data, error } = await supabase.from("projects")
    .select("id,name,project_data,updated_at,created_at")
    .eq("user_id", currentUser.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) return status(`Could not load: ${error.message}`);
  if (!data) return status("No cloud projects found for this account yet.");
  try {
    window.applyPatternStudioState(data.project_data);
    status(`Loaded: ${data.name}`);
  } catch (err) {
    status(`Project could not be opened: ${err.message}`);
  }
});

supabase.auth.onAuthStateChange((_event, session) => renderAuth(session?.user || null));
refreshSession().catch((error) => status(`Connection problem: ${error.message}`));
