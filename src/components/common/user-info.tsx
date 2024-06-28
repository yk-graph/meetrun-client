'use client'

import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'
import { FaThreads } from 'react-icons/fa6'

import { Age, Gender, Job } from '@/enums'

interface UserInfoProps {
  name: string
  gender?: number | null
  age?: number | null
  jobs?: number[] | null
  displaySns?: boolean
  twitter?: string | null
  facebook?: string | null
  instagram?: string | null
  threads?: string | null
}

const UserInfo = ({
  name,
  gender,
  age,
  jobs,
  displaySns = true,
  twitter,
  facebook,
  instagram,
  threads,
}: UserInfoProps) => {
  return (
    <div className="text-center">
      <h3 className="font-bold">{name}さん</h3>
      {(gender || age || jobs) && (
        <>
          <div className="h-[1px] w-10 bg-slate-300 my-1.5 m-auto" />
          {jobs &&
            jobs.map((job) => (
              <p key={job} className="text-slate-500 text-sm">
                {Job[job]}
                <br />
              </p>
            ))}
          <p className="text-slate-500 text-sm">
            {gender && Gender[gender]} {age && Age[age]}
          </p>
        </>
      )}
      {displaySns && (
        <>
          <div className="h-[1px] w-10 bg-slate-300 my-1.5 m-auto" />
          <div className="flex justify-center items-center gap-2">
            <FaTwitter size={20} color={twitter ? '#fff' : '#cbd5e1'} className="cursor-pointer hover:opacity-80" />
            <FaFacebook size={20} color={facebook ? '#fff' : '#cbd5e1'} className="cursor-pointer hover:opacity-80" />
            <FaInstagram size={20} color={instagram ? '#fff' : '#cbd5e1'} className="cursor-pointer hover:opacity-80" />
            <FaThreads size={20} color={threads ? '#fff' : '#cbd5e1'} className="cursor-pointer hover:opacity-80" />
          </div>
        </>
      )}
    </div>
  )
}

export default UserInfo
