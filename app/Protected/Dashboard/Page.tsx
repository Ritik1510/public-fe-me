import { Button } from '@/components/ui/button'

const user = 'Admin';

const Page = () => {
  const handler = () => {
    console.log('Dashboard Page Button Clicked')
  }
  
  return (
    <div>
      <Button onClick={handler}>
        Dashboard Page
      </Button>
    </div>
  )
}

export default Page