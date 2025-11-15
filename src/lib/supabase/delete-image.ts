import { supabaseServer } from './server'

/**
 * Supabase Storage에서 이미지 삭제
 * @param imageUrl - 삭제할 이미지의 공개 URL
 * @returns 성공 여부
 */
export async function deleteImage(imageUrl: string): Promise<boolean> {
  try {
    if (!imageUrl) return true

    console.log('Deleting image:', imageUrl)

    // URL에서 파일 경로 추출
    // 예: https://xxx.supabase.co/storage/v1/object/public/pocketletter/images/uid-timestamp.jpg
    // -> images/uid-timestamp.jpg
    const urlParts = imageUrl.split('/storage/v1/object/public/pocketletter/')
    if (urlParts.length < 2) {
      console.error('Invalid image URL format:', imageUrl)
      return false
    }

    const filePath = urlParts[1]
    console.log('File path to delete:', filePath)

    // Supabase Storage에서 삭제
    const { error } = await supabaseServer.storage
      .from('pocketletter')
      .remove([filePath])

    if (error) {
      console.error('Delete error:', error)
      return false
    }

    console.log('Image deleted successfully')
    return true
  } catch (error) {
    console.error('Unexpected delete error:', error)
    return false
  }
}
