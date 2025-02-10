import { SmallHeading } from '@/components/common'
import { UserResponse } from '@/types'
import { convertActiveAreaToDisplayText } from '@/utils'

function UserInfoSection({ user }: { user: UserResponse }) {
  const areaText = convertActiveAreaToDisplayText(user.activeAreas)

  return (
    <section className="space-y-8">
      {/* メッセージ */}
      {user.message && (
        <div className="space-y-2">
          <SmallHeading title="メッセージ" />
          <p className="text-sm leading-6 whitespace-pre-wrap">{user.message}</p>
        </div>
      )}

      {/* 活動エリア */}
      <div className="space-y-2">
        <SmallHeading title="活動エリア" />
        <p className="text-sm leading-6 whitespace-pre-wrap">{areaText}</p>
      </div>

      {/* プロフィール */}
      {user.profile && (
        <div className="space-y-2">
          <SmallHeading title="プロフィール" />
          <p className="text-sm leading-6 whitespace-pre-wrap">{user.profile}</p>
        </div>
      )}

      {/* スポーツ歴 */}
      {user.sport && (
        <div className="space-y-2">
          <SmallHeading title="スポーツ歴" />
          <p className="text-sm leading-6 whitespace-pre-wrap">{user.sport}</p>
        </div>
      )}

      {/* 旅行先 */}
      {user.travel && (
        <div className="space-y-2">
          <SmallHeading title="今まで行った旅行先" />
          <p className="text-sm leading-6 whitespace-pre-wrap">{user.travel}</p>
        </div>
      )}
    </section>
  )
}

export default UserInfoSection
