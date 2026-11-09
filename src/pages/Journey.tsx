import PageHeader from '../components/PageHeader'
import Milestones from '../components/Milestones'

export default function Journey() {
  return (
    <>
      <PageHeader
        title="From 96% in Class X to AIR 3."
        accent={['AIR', '3']}
        intro="Seven milestones in order. Use the tabs, the arrows or your keyboard to move between them."
      />
      <Milestones />
    </>
  )
}
