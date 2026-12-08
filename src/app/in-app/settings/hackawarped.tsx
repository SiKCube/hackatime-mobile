import HackawarpedCtxProvider from '@/features/hackawarped/context/hackawarped-ctx-provider';
import Slides from '@/features/hackawarped/slides';

export default function Hackawarped() {
  return (
    <HackawarpedCtxProvider>
      <Slides />
    </HackawarpedCtxProvider>
  )
}
