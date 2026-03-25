import { HeartIcon, SmileIconBlue } from '@/icons'
import useUserStore from '@/stores/userStrore'
import { loginSchema } from '@/validations/schema'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Link} from 'react-router'
import { Slide, toast } from 'react-toastify'


function Login() {
  const login = useUserStore(state => state.login)
  const { register, handleSubmit, formState, reset } = useForm({
    resolver: zodResolver(loginSchema),
    mode: 'onSubmit'
  })

  const { errors, isSubmitting, isValid } = formState

  const onSubmit = async (data) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      const resp = await login(data)
      // toast.success(resp.data.message, { autoClose: 1500 })
    } catch (error) {
      console.dir(error)
      const errMsg = error.response?.data?.message || error.message
      toast.error(errMsg, { autoClose: 1500, transition: Slide })
    }
  }

  return (
    <>
      <div className='bg-login-bg bg-cover bg-center w-full h-211'>
        <div className='flex flex-col w-full mx-auto items-center pt-30 pb-8'>
          <div className='text-2xl font-bold text-blue-400'>Logo</div>
          <div className='mt-20'><SmileIconBlue className='w-10' /></div>
          <div className='mt-5 text-xl font-semibold text-blue-600'>Welcome</div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <fieldset disabled={isSubmitting}>
            <div className='mt-10 w-full'>
              <div className='mb-5 w-60 mx-auto'>
                <input type="text" placeholder="Username" className="input input-md" {...register('username')} />
                <p className='text-sm text-error mt-2'>{errors.username?.message}</p>
              </div>
              <div className='mb-10 w-60 mx-auto'>
                <input type="text" placeholder="Password" className="input input-md" {...register('password')} />
                <p className='text-sm text-error mt-2'>{errors.password?.message}</p>
              </div>

              <div className='flex flex-col gap-5'>
                <button className="btn bg-blue-600 text-white w-30 mx-auto" disabled={!isValid}>
                  Login
                  <HeartIcon className='w-5' />
                  {isSubmitting && <span className="loading loading-dots loading-md"></span>}
                </button>

                <Link to="/register">
                  <button type='button' className="text-green-600 border-none w-full mx-auto font-bold cursor-pointer">
                    Sign up
                  </button>
                </Link>
              </div>
            </div>
          </fieldset>

        </form>

      </div>
    </>
  )
}

export default Login