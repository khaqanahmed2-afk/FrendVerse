export interface CardData {
  sender_name?: string
  recipient_name?: string
  friend_name?: string
  message?: string
  custom_message?: string
  title?: string
  [key: string]: any
}

export function cardContent(card?: CardData) {
  const recipient = card?.recipient_name || card?.friend_name || 'Friend'
  const sender = card?.sender_name || 'Your Best Friend'
  const message = card?.message || card?.custom_message || 'Thank you for being such an incredible friend!'
  const title = card?.title || 'Happy Friendship Day!'
  const greeting = card?.greeting || `Dear ${recipient},`
  const letter = card?.letter || card?.custom_message || message
  const final = card?.final || 'With love and beautiful memories,'

  return {
    ...card,
    recipient,
    sender,
    message,
    title,
    greeting,
    letter,
    final,
  }
}
