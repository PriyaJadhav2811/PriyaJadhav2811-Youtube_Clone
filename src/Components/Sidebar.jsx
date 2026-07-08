import style from "../CSS/Sidebar.module.css";

import { MdHomeFilled } from "react-icons/md";
import { SiYoutubeshorts } from "react-icons/si";
import { MdOutlineSubscriptions } from "react-icons/md";
import { MdHistory } from "react-icons/md";
import { MdOutlineThumbUp } from "react-icons/md";
import { MdOutlineMusicNote } from "react-icons/md";
import { MdSportsEsports } from "react-icons/md";

function Sidebar({ toggle }) {
  return (
    <div className={toggle ? style.sidebarOpen : style.sidebarClose}>

      <div className={style.item}>
        <MdHomeFilled className={style.icon} />
        {toggle && <span>Home</span>}
      </div>

      <div className={style.item}>
        <SiYoutubeshorts className={style.icon} />
        {toggle && <span>Shorts</span>}
      </div>

      <div className={style.item}>
        <MdOutlineSubscriptions className={style.icon} />
        {toggle && <span>Subscriptions</span>}
      </div>

      <div className={style.item}>
        <MdHistory className={style.icon} />
        {toggle && <span>History</span>}
      </div>

      <div className={style.item}>
        <MdOutlineThumbUp className={style.icon} />
        {toggle && <span>Liked Videos</span>}
      </div>

      <div className={style.item}>
        <MdOutlineMusicNote className={style.icon} />
        {toggle && <span>Music</span>}
      </div>

      <div className={style.item}>
        <MdSportsEsports className={style.icon} />
        {toggle && <span>Gaming</span>}
      </div>

    </div>
  );
}

export default Sidebar;