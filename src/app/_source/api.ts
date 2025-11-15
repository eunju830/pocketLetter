export interface NFCData {
  picc: string
  enc: string
  mac: string
}

export interface TagMeUidRequest {
  projectCode: string
  secretCode: string
  nfc: NFCData
}

export interface TagMeUidResponse {
  statusCode: number
  message: string
  data: {
    uid: string
  }
}

// api.ts
const API_HOST = 'https://service-api.tagme.my'

export const postTagMeUid = async (
  data: TagMeUidRequest,
): Promise<TagMeUidResponse> => {
  const response = await fetch(`${API_HOST}/v1/tagme-open/uid/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`)
  }

  return response.json()
}
