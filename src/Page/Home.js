import Hero from "../Compement/Home/Hero";
import Menu from "../Compement/Menue";
import Service from "../Compement/Home/service";
import Team from "../Compement/Home/Team";
import About1 from "../Compement/Home/about1";

import Coments from "../Compement/Home/comments";
function Home(){
    return(
        
<div className="flex flex-col "> <Menu />
 <Hero /> <About1 />   <Service />  <Team /> <Coments />   
 </div>
    )
}
export default Home;