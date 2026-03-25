import veryHappy from '@/assets/veryhappy.svg'
import happy from '@/assets/happy.svg'
import sad from '@/assets/sad.svg'
import badDay from '@/assets/badday.svg'
import angry from '@/assets/angry.svg'
import { Link } from 'react-router'

function moodIcon() {
    return (
        <>
            <div className='flex justify-center py-2 bg-amber-50 rounded-4xl w-xs'>
                <Link to="/mydiary">
                    <img src={veryHappy} alt="very happy icon" className='w-15 hover:scale-150' />
                </Link>

                <Link to="/mydiary">
                    <img src={happy} alt="happy icon" className='w-15 hover:scale-150' />
                </Link>

                <Link to="/mydiary">
                    <img src={sad} alt="sad icon" className='w-15 hover:scale-150' />
                </Link>

                <Link to="/mydiary">
                    <img src={badDay} alt="bad day icon" className='w-15 hover:scale-150' />
                </Link>

                <Link to="/mydiary">
                    <img src={angry} alt="angry icon" className='w-15 hover:scale-150' />
                </Link>
            </div>
        </>

    )
}

export default moodIcon