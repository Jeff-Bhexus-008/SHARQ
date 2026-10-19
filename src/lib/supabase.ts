import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabaseConfigError =
  'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env.local file before enabling auth.'

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl.startsWith('https://') &&
    supabaseAnonKey.length > 0,
)

export function getSupabaseClient() {
  if (!isSupabaseConfigured) {
    return null
  }

  return createClient(supabaseUrl!, supabaseAnonKey!)
}

export async function signInWithSupabase(email: string, password: string) {
  const client = getSupabaseClient()

  if (!client) {
    return {
      data: { user: null, session: null },
      error: new Error(supabaseConfigError),
    }
  }

  return client.auth.signInWithPassword({ email, password })
}

export async function signUpWithSupabase(email: string, password: string, fullName: string) {
  const client = getSupabaseClient()

  if (!client) {
    return {
      data: { user: null, session: null },
      error: new Error(supabaseConfigError),
    }
  }

  return client.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  })
}

export async function resetPasswordForSupabase(email: string) {
  const client = getSupabaseClient()

  if (!client) {
    return {
      data: null,
      error: new Error(supabaseConfigError),
    }
  }

  return client.auth.resetPasswordForEmail(email)
}

export async function signOutSupabase() {
  const client = getSupabaseClient()

  if (!client) {
    return {
      error: new Error(supabaseConfigError),
    }
  }

  return client.auth.signOut()
}

export async function getSupabaseSession() {
  const client = getSupabaseClient()

  if (!client) {
    return {
      data: { session: null },
      error: new Error(supabaseConfigError),
    }
  }

  return client.auth.getSession()
}
