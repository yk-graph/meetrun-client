'use server'

const upToCloudStorage = async ({ url, body }: { url: string; body: FormData }) => {
  return await fetch(url, { method: 'POST', body })
}

export default upToCloudStorage
