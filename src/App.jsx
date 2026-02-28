import { Environment, OrbitControls, ScrollControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import React from 'react'
import MacContainer from './MacContainer'

const App = () => {
  return (
    <div className='w-full h-screen font-[`Helvetica_Now_Display`]'>
      <div className="navbar flex gap-10 pt-10 pb-3 absolute top-0 left-1/2 -translate-x-1/2">
        {["iPhone","iPad","Services","IOS","Mac","Products","iPhone","iPad","Services","IOS","Mac","Products"].map(e=>(
          <a href='#' className='text-white font-medium text-sm capitalize'>{e}</a>
        ))}
      </div>
      <div className='absolute flex flex-col items-center text-white top-[14vh] left-1/2 -translate-x-1/2 text-center'>
        <h3 className='masked text-6xl tracking-tighter font-normal'>macbook pro.</h3>
        <h5>Oh so pro!</h5>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
      </div>
      <Canvas camera={{ fov: 12, position: [0, -10, 220] }}>
        {/* <OrbitControls /> */}
        <Environment files={[
          'https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/studio_small_09_2k.hdr'
        ]} />
        <ScrollControls>
          <MacContainer />
        </ScrollControls>
      </Canvas>
    </div>
  )
}

export default App