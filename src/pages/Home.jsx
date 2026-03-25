import MoodIcon from '@/components/moodIcon'
import { AddIcon } from '@/icons'
import "cally"
import { Link } from 'react-router'

function Home() {
  return (
    <>
      < div className='bg-header-bg3 bg-cover bg-center w-full h-212 pt-15 flex flex-col items-center'>
        <div className='text-2xl font-bold text-blue-400 w-max mx-auto'>Logo</div>
        <input type="text" placeholder='search' className='bg-white text-xs py-2 px-3 rounded-xl w-70 mt-10' />

        <div className='w-max mx-auto pt-5 pb-10'>
          <calendar-date className="cally bg-base-100 border border-base-300 shadow-lg rounded-box">
            <svg aria-label="Previous" className="fill-current size-4" slot="previous" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M15.75 19.5 8.25 12l7.5-7.5"></path></svg>
            <svg aria-label="Next" className="fill-current size-4" slot="next" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="m8.25 4.5 7.5 7.5-7.5 7.5"></path></svg>
            <calendar-month></calendar-month>
          </calendar-date>
        </div>
        <div>
          <MoodIcon />
        </div>
        <Link to="/creatediary">
        <AddIcon className='w-15 mt-10' />
        </Link>
      </div>
    </>

  )
}

export default Home