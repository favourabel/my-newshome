import React from 'react'
import imagedesktop from "./assets/imagedesktop.jpg"
import retro from "./assets/retro.jpg";
import laptops from "./assets/laptops.jpg";
import growth from "./assets/growth.jpg";
import Navbar from './component/Navbar';



const App = () => {
  return (
    <div>

       <div style={{backgroundColor: 'white'}}>

       <Navbar/>

         <div className='flex flex-col mt-[40px] px-[20px] md:px-0'>

  <div className='flex flex-col md:flex-row md:ml-[15%] gap-[30px]'>
    
    <div>
      <img
        src={imagedesktop}
        className='w-full md:w-[600px] md:ml-[10%]'
      />
    </div>

    <div className='w-full md:w-auto'>

      <form className='w-full md:w-[80%] md:ml-[25%] bg-black'>

        <div className='pl-[20px] border-b-[1px] border-b-[white]'>
          <p className='text-orange-500 text-[23px] pt-[30px]'>New</p>

          <p className='text-white pt-[20px] text-[19px]'>
            Hydrogen vs Electric cars
          </p>

          <p className='text-white pt-[13px] pb-[20px]'>
            Will hydrogen-fueled cars ever catch up to
            <br />
            EVs?
          </p>
        </div>

        <div className='pl-[20px] pt-[30px] border-b-[1px] border-b-[white]'>

          <p className='text-white text-[19px]'>
            The Downside of Ai Artistry
          </p>

          <p className='text-white pt-[13px] text-[16px] pb-[30px]'>
            What are the possible adverse effect of
            <br />
            on-demand Ai image generation?
          </p>

        </div>

        <div className='pt-[30px] pl-[20px]'>

          <p className='text-white text-[19px]'>
            Is VC Funding Drying Up?
          </p>

          <p className='text-white pt-[10px] text-[16px] pb-[60px]'>
            private funding by vc firms is down 50%
            <br />
            YOY.we take a look at what that means.
          </p>

        </div>

      </form>

    </div>

  </div>


  <div className='flex flex-col md:flex-row md:ml-[18%] mt-[60px]'>

    <div>

      <div className='flex flex-col md:flex-row gap-[20px]'>

        <h1 className='text-black font-bold text-[35px]'>
          The Bright
          <br />
          Future of
          <br />
          Web 3.0 ?
        </h1>

        <div>

          <p className='mt-[15px] text-[18px]'>
            we dive into the next evolution of web that claims
            <br />
            to put the power of the platform back
            <br />
            into thr hands of the people.But is it really
            <br />
            fufilling it promise?
          </p>

          <button className='text-black text-[16px] p-[12px_20px] mt-[30px] bg-orange-500 font-bold rounded-[3px]'>
            READ MORE
          </button>

        </div>

      </div>

    </div>

  </div>

</div>


<div className='flex flex-col md:flex-row px-[20px] md:ml-[50px] mt-[10%] pb-[60px] gap-[40px]'>

  <div className='flex flex-col md:flex-row gap-[20px]'>

    <img src={retro} className='w-[100px] h-[140px]' />

    <div className='md:ml-[23px]'>
      <p className='text-orange-500 text-[20px] font-bold'>01</p>

      <p className='font-bold mt-[10px] text-[18px]'>
        Reviving Retri Pcs
      </p>

      <p className='mt-[10px]'>
        What happens when old PCs
        <br />
        are given modern upgrades
      </p>
    </div>

  </div>


  <div className='flex flex-col md:flex-row gap-[20px]'>

    <img src={laptops} className='w-[100px] h-[140px]' />

    <div className='md:ml-[23px]'>
      <p className='text-orange-500 text-[20px] font-bold'>02</p>

      <p className='font-bold mt-[10px] text-[18px]'>
        Reviving Retri Pcs
      </p>

      <p className='mt-[10px]'>
        What happens when old PCs
        <br />
        are given modern upgrades
      </p>
    </div>

  </div>


  <div className='flex flex-col md:flex-row gap-[20px]'>

    <img src={growth} className='w-[100px] h-[140px]' />

    <div className='md:ml-[23px]'>
      <p className='text-orange-500 text-[20px] font-bold'>03</p>

      <p className='font-bold mt-[10px] text-[18px]'>
        Reviving Retri Pcs
      </p>

      <p className='mt-[10px]'>
        What happens when old PCs
        <br />
        are given modern upgrades
      </p>
    </div>

  </div>

</div>  
   </div> 
    </div>

    
  )
}

export default App;
