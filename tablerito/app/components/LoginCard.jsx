export default function LoginCard({ girarCarta }) {
  return (
    <div className='absolute inset-0 bg-white border-2 border-gray-300 flex flex-col items-center justify-center backface-hidden rounded-2xl shadow-lg'>
      <h2 className='text-2xl font-bold mb-2'>Login</h2>
      <input type='text' placeholder='Email' className='border p-2 m-2 w-3/4 rounded' />
      <input type='password' placeholder='Password' className='border p-2 m-2 w-3/4 rounded' />
      <button className='bg-blue-500 text-white p-2 rounded w-3/4 mt-2'>Login</button>
      <p className='text-sm mt-3'>
        Don{"'"}t have an account?{" "}
        <button onClick={girarCarta} className='text-blue-500 underline'>
          Sign up
        </button>
      </p>
    </div>
  )
}
