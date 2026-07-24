import Navbar from "./Navbar";
import Sidebar from "./Sidebar";


function Layout({ children }) {

  return (

    <div
      style={{
        display:"flex",
        height:"100vh",
        overflow:"hidden"
      }}
    >


      <Sidebar />


      <div
        style={{
          flex:1,
          display:"flex",
          flexDirection:"column"
        }}
      >


        <Navbar />


        <main
          style={{
            flex:1,
            overflow:"auto",
            background:"#f5f6fa",
            padding:"20px"
          }}
        >

          {children}

        </main>


      </div>


    </div>

  );

}


export default Layout;