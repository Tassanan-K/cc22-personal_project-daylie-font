import { DiaryIcon, HomeIcon, SearchIcon, SmileIcon, UserIcon } from '@/icons'
import React from 'react'
import { Link} from 'react-router'

function NavBar() {
    return (
        <div >
            <div className='pt-5 pb-3 bg-login-bg bg-ctop bg-cover fixed bottom-0 z-100 w-full'>
                 {/* <div className='text-2xl font-bold text-blue-400 w-max mx-auto'>Logo</div> */}
                <div className="flex-1 flex justify-between mx-5">

                    <div className="avatar justify-center items-center">
                        <div className="w-15 h-15 rounded-full flex! justify-center items-center bg-white hover:bg-blue-100">
                            <Link to='/'>
                            <HomeIcon className='w-12' />
                            </Link>
                        </div>
                    </div>

                    <div className="avatar justify-center items-center">
                        <div className="w-15 h-15 rounded-full flex! justify-center items-center bg-white hover:bg-blue-100">
                            <Link to='/mydiary'>
                            <DiaryIcon className='w-9' />
                            </Link>
                        </div>
                    </div>

                    <div className="avatar justify-center items-center">
                        <div className="w-15 h-15 rounded-full flex! justify-center items-center bg-white hover:bg-blue-100">
                            <SmileIcon className='w-12' />
                        </div>
                    </div>

                    <div className="avatar justify-center items-center">
                        <div className="w-15 h-15 rounded-full flex! justify-center items-center bg-white hover:bg-blue-100">
                            <Link to='/profile'>
                            <UserIcon className='w-10' />
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
           
        </div>
    )
}

export default NavBar