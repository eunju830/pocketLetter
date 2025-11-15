import { CustomDialog } from '@/components/CustomDialog'
import { useGlobalStore } from '@/stores/global/store'

import { useDeleteLetter } from '../hook/api/usePocketLetter'

interface ResetAlertProps {
  open: boolean
  onClose: () => void
}

export const ResetAlert = ({ open, onClose }: ResetAlertProps) => {
  const { mutate: deleteLetter, isPending } = useDeleteLetter()

  const uid = useGlobalStore((state) => state.uid)

  const handleDeleteLetter = () => {
    if (uid) {
      deleteLetter({ uid })
    }
  }

  return (
    <CustomDialog
      size={'sm'}
      open={open}
      onOpenChange={onClose}
      title={'정말 편지를 초기화할까요?'}
      description={'모든 편지 내용이 초기화되며, 복구할 수 없어요'}
      action={{
        label: '초기화',
        onClick: handleDeleteLetter,
        loading: isPending,
      }}
      onCancel={onClose}
    />
  )
}
