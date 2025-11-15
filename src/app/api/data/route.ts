import { NextRequest, NextResponse } from 'next/server'

import { supabaseServer } from '@/lib/supabase/server'
import { uploadImage } from '@/lib/supabase/upload-image'

/**
 * POST /api/data
 * 새로운 pocketletter 데이터를 생성하는 API
 */
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    const uid = formData.get('uid') as string
    const title = formData.get('title') as string
    const letter = formData.get('letter') as string
    const imageDescription = formData.get('image_description') as string
    const imageFile = formData.get('image') as File | null

    if (!uid || !title || !letter) {
      return NextResponse.json(
        { error: 'uid, title, letter are required' },
        { status: 400 },
      )
    }

    // 이미지 업로드 처리
    let imageUrl: string | null = null

    if (imageFile && imageFile.size > 0) {
      const fileSizeMB = (imageFile.size / 1024 / 1024).toFixed(2)
      console.log(
        'Uploading image:',
        imageFile.name,
        'Size:',
        fileSizeMB,
        'MB',
        `(${imageFile.size} bytes)`,
      )

      // 1MB 초과 시 에러 반환
      if (imageFile.size > 1024 * 1024) {
        return NextResponse.json(
          {
            error: `이미지 파일 크기가 1MB를 초과합니다. (현재: ${fileSizeMB}MB)`,
          },
          { status: 400 },
        )
      }

      const uploadedUrl = await uploadImage(imageFile, uid)
      if (uploadedUrl) {
        imageUrl = uploadedUrl
        console.log('Image uploaded successfully:', uploadedUrl)
      } else {
        console.error('Failed to upload image')
        return NextResponse.json(
          { error: '이미지 업로드에 실패했습니다.' },
          { status: 500 },
        )
      }
    }

    // 데이터베이스에 저장
    const { data, error } = await supabaseServer
      .from('pcoketletter')
      .insert({
        uid,
        title,
        letter,
        image_description: imageDescription || '',
        image_url: imageUrl || '',
        created_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Failed to create data', details: error.message },
        { status: 500 },
      )
    }

    return NextResponse.json({ data }, { status: 201 })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    )
  }
}
