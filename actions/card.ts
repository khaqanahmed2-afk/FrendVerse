'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function createCard(formData: FormData) {
  console.log('--- START createCard ---')
  console.log('FormData received:', Object.fromEntries(formData.entries()))
  
  const yourName = formData.get('yourName') as string
  const friendName = formData.get('friendName') as string
  const recipientName = formData.get('recipientName') as string
  const customMessage = formData.get('customMessage') as string
  const hiddenMessage = formData.get('hiddenMessage') as string
  const templateSlug = formData.get('template') as string
  
  if (!yourName || !friendName || !recipientName) {
    console.error('Validation Error: Required fields are missing.')
    return { error: 'Required fields are missing.' }
  }

  if (!templateSlug) {
    console.error('Validation Error: Template slug is missing.')
    return { error: 'Template is missing.' }
  }

  const supabase = await createClient()
  
  // Verify the user is authenticated before creating the card.
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  if (authError || !user) {
    console.error('Authentication Error:', authError)
    // Return a special error code to tell the client to redirect
    return { error: 'UNAUTHENTICATED' }
  }
  
  console.log('User authenticated:', user.id)

  // Verify template parameter
  const { data: template, error: templateError } = await supabase
    .from('templates')
    .select('id')
    .eq('slug', templateSlug)
    .single()

  if (templateError || !template) {
    console.error('Database Error (Template verification failed):', templateError)
    return { error: 'Invalid template selected.' }
  }

  console.log('Template verified:', template.id)

  const slug = crypto.randomUUID().slice(0, 10) // generate unique 10-char slug

  const insertPayload = {
    slug,
    user_id: user.id,
    template_id: template.id,
    your_name: yourName,
    friend_name: friendName,
    recipient_name: recipientName,
    custom_message: customMessage,
    hidden_message: hiddenMessage,
  }
  
  console.log('Attempting DB insert with payload:', insertPayload)

  const { data, error } = await supabase
    .from('cards')
    .insert(insertPayload)
    .select('slug')
    .single()

  if (error) {
    console.error('Database Error (Cards Insert Failed):')
    console.error(JSON.stringify(error, null, 2))
    return { error: `Database error: ${error.message} (Code: ${error.code})` }
  }

  console.log('--- END createCard SUCCESS ---')
  return { slug: data.slug }
}
