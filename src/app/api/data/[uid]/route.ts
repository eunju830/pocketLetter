import { NextRequest, NextResponse } from 'next/server'

import { deleteImage } from '@/lib/supabase/delete-image'
import { supabaseServer } from '@/lib/supabase/server'
import { PocketLetter } from '@/types/pocketletter'

/**
 * GET /api/data/[uid]
 * uid로 pocketletter 데이터를 조회하는 API
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { uid: string } },
) {
  try {
    const { uid } = params

    if (!uid) {
      return NextResponse.json({ error: 'UID is required' }, { status: 400 })
    }

    const { data, error } = await supabaseServer
      .from('pcoketletter')
      .select('*')
      .eq('uid', uid)
      .single<PocketLetter>()

    if (error) {
      console.error('Supabase error:', error)

      if (error.code === 'PGRST116') {
        return NextResponse.json({ error: 'Data not found' }, { status: 404 })
      }

      return NextResponse.json(
        { error: 'Failed to fetch data', details: error.message },
        { status: 500 },
      )
    }

    return NextResponse.json({ data }, { status: 200 })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    )
  }
}

/**
 * DELETE /api/data/[uid]
 * uid로 pocketletter 데이터와 관련 이미지를 삭제하는 API
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { uid: string } },
) {
  try {
    const { uid } = params

    if (!uid) {
      return NextResponse.json({ error: 'UID is required' }, { status: 400 })
    }

    // 1. 먼저 데이터 조회 (이미지 URL 확인용)
    const { data: existingData, error: fetchError } = await supabaseServer
      .from('pcoketletter')
      .select('*')
      .eq('uid', uid)
      .single<PocketLetter>()

    if (fetchError) {
      if (fetchError.code === 'PGRST116') {
        return NextResponse.json({ error: 'Data not found' }, { status: 404 })
      }
      return NextResponse.json(
        { error: 'Failed to fetch data', details: fetchError.message },
        { status: 500 },
      )
    }

    // 2. 이미지가 있으면 Storage에서 삭제
    if (existingData.image_url) {
      console.log('Deleting image from storage:', existingData.image_url)
      await deleteImage(existingData.image_url)
    }

    // 3. 데이터베이스에서 삭제
    const { error: deleteError } = await supabaseServer
      .from('pcoketletter')
      .delete()
      .eq('uid', uid)

    if (deleteError) {
      console.error('Database delete error:', deleteError)
      return NextResponse.json(
        { error: 'Failed to delete data', details: deleteError.message },
        { status: 500 },
      )
    }

    console.log('Successfully deleted data for uid:', uid)
    return NextResponse.json(
      { message: 'Successfully deleted', uid },
      { status: 200 },
    )
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    )
  }
}
