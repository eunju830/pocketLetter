import { supabaseServer } from './server'

/**
 * Supabase Storage에 이미지 업로드
 * @param file - 업로드할 파일
 * @param uid - 고유 식별자
 * @returns 업로드된 이미지의 공개 URL
 */
export async function uploadImage(
  file: File,
  uid: string,
): Promise<string | null> {
  try {
    console.log('Starting image upload for uid:', uid)
    console.log('File details:', {
      name: file.name,
      size: file.size,
      type: file.type,
    })

    // 파일 확장자 추출
    const fileExt = file.name.split('.').pop()
    // 파일명 생성 (uid + timestamp + 확장자)
    const fileName = `${uid}-${Date.now()}.${fileExt}`
    // 저장 경로 (pocketletter 버킷의 images 폴더)
    const filePath = `images/${fileName}`

    console.log('Upload path:', filePath)

    // ArrayBuffer로 변환
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    console.log('Buffer size:', buffer.length)

    // Supabase Storage에 업로드
    const { data, error } = await supabaseServer.storage
      .from('pocketletter') // 버킷 이름
      .upload(filePath, buffer, {
        contentType: file.type,
        upsert: false,
      })

    if (error) {
      console.error('Supabase Storage upload error:', error)
      console.error('Error details:', JSON.stringify(error, null, 2))
      return null
    }

    console.log('Upload successful, data:', data)

    // 공개 URL 가져오기
    const {
      data: { publicUrl },
    } = supabaseServer.storage.from('pocketletter').getPublicUrl(data.path)

    console.log('Public URL:', publicUrl)

    return publicUrl
  } catch (error) {
    console.error('Unexpected upload error:', error)
    if (error instanceof Error) {
      console.error('Error message:', error.message)
      console.error('Error stack:', error.stack)
    }
    return null
  }
}
