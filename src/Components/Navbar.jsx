import style from "../css/Navbar.module.css";

import {
  Menu,
  Search,
  Bell,
  UserCircle,
  Mic,
  Plus,
} from "lucide-react";

function Navbar({toggle,settoggle}) {
  return (
    <div className={style.navbar}>

      
      <div className={style.left}>

        <div className={style.menu}
             onClick={() => settoggle(!toggle)}
        
        >
          <Menu />
        </div>

        <div className={style.logo}>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg"
            alt="YouTube"
          />
        </div>

      </div>

      <div className={style.middle}>

  <div className={style.searchBox}>
    <input
      type="text"
      placeholder="Search"
      className={style.search}
    />

    <div className={style.searchBtn}>
      <Search />
    </div>
    </div>

    <div className={style.mic}>
      <Mic />
    </div>

    </div>
      
      <div className={style.right}>

        <div className={style.create}>
          <Plus size={22} strokeWidth={2.5}/>
          <span>Create</span>
    
        </div>

        <div className={style.notification}>
          <Bell />
        </div>

        <div className={style.profile}>
          <UserCircle />
        </div>

      </div>

    </div>
  );
}

export default Navbar;