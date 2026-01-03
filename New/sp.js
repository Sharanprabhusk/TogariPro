// sp.js
const supabaseUrl = 'https://jpwpmcdhwrkxhglrmimh.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impwd3BtY2Rod3JreGhnbHJtaW1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjczMzAzNjYsImV4cCI6MjA4MjkwNjM2Nn0.bL7dBLK5dWenzwSXAYN_XRB2HbxIGcWxD3cAKoatedc';

// Attach to window so all other scripts can see 'supabase'
window.supabase = supabase.createClient(supabaseUrl, supabaseKey);

console.log("Supabase Engine Initialized");

// Test connection
async function testSupabaseConnection() {
  try {
    const { data, error } = await window.supabase.auth.getSession();
    if (error) {
      console.error("Supabase connection failed:", error.message);
      return false;
    } else {
      console.log("Supabase connected successfully. Current session:", data);
      return true;
    }
  } catch (err) {
    console.error("Error testing Supabase connection:", err);
    return false;
  }
}

// Run the test
testSupabaseConnection();
