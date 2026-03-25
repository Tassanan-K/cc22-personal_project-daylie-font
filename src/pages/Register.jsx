import { mainApi } from '@/api/mainApi'
import { RegisterIcon, SmileIconGreen } from '@/icons'
import { registerSchema } from '@/validations/schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { Slide, toast } from 'react-toastify'

function Register() {
  const navigate = useNavigate()

  const { register, handleSubmit, formState, reset } = useForm({
    resolver: zodResolver(registerSchema),
    mode: 'onSubmit',
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    }
  })

  const { errors, isSubmitting } = formState

  const onSubmit = async (data) => {
    // console.log(data)
    try {
      const resp = await mainApi.post('/auth/register', data) //ต้องลง cors ที่ backend ด้วยเพราะ url ไม่ตรงกัน
      toast.success(resp.data.message)
      navigate('/login')
      // console.log(resp)
    } catch (error) {
      console.dir(error)
      const errMsg = error.response?.data?.error || error.message
      toast.error(errMsg, {autoClose: 1000, transition: Slide})
    }
  }

  return (
    <>
      <div className='bg-register-bg bg-cover bg-center w-full h-212'>
        <div className='flex flex-col w-full mx-auto items-center pt-20 pb-5'>
        <div className='text-2xl font-bold text-blue-400'>Logo</div>
        <div className='mt-20'><SmileIconGreen className='w-10' /></div>
        <div className='mt-5 text-xl font-semibold text-green-700'>Sign up</div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className='mt-10 w-full'>
          
              <div className='my-5 w-60 mx-auto'>
                <input type="text" placeholder="Username" className="input input-md" {...register('username')} />
                <p className="text-xs text-error mt-2">{errors.username?.message}</p>
              </div>
              <div className='my-5 w-60 mx-auto'>
                <input type="email" placeholder="E-mail" className="input input-md" {...register('email')} />
                <p className="text-xs text-error mt-2">{errors.email?.message}</p>
              </div>
              <div className='mb-5 w-60 mx-auto'>
                <input type="password" placeholder="Password" className="input input-md" {...register('password')} />
                <p className="text-xs text-error mt-2">{errors.password?.message}</p>
              </div>
              <div className='mb-2 w-60 mx-auto'>
                <input type="password" placeholder="Confirm password" className="input input-md" {...register('confirmPassword')} />
                <p className="text-xs text-error mt-2">{errors.confirmPassword?.message}</p>
              </div>
            
              
                <button type='button' className="text-gray-400 border-none mx-auto text-xs w-full mb-8 cursor-pointer">
                  Forgot password?
                </button>
              


            <div className='flex flex-col gap-3'>
              <button className="btn bg-green-600 text-white w-30 mx-auto">
                Sign up
                <RegisterIcon className='w-5' />
              </button>

              <button type='button' className="text-white border-none mx-auto text-xs cursor-pointer bg-blue-500 rounded-xl p-2" onClick={() => reset()}>
                Clear form
              </button>
            </div>
          </div>
        </form>

      </div>
    </>
  )
}

export default Register