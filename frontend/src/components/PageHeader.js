import Favorites from "./Favorites";
import Register from "./Register";
import Login from "./Login";
import React from "react";
import { Layout, Row, Col, Button, Menu, ConfigProvider} from "antd";
import { HomeOutlined, FireOutlined, VideoCameraOutlined, StarFilled } from "@ant-design/icons";


const { Header } = Layout;


function PageHeader({
  loggedIn,
  signoutOnClick,
  signinOnSuccess,
  favoriteItems,
}) {
  return (
  <ConfigProvider>
  <Header
    style={{
      background: 'linear-gradient(135deg, #1a093e 0%, #3b1e86 45%, #001b3f 100%)',
      padding: '0 24px',
      borderBottom: '1px solid #2a2a3d',
      display: 'flex',
      alignItems: 'center',
      height: 64,
    }}
  >
    {/*  Logo */}
    <div style={{ color: '#fff', fontWeight: 700, letterSpacing: 0.5, fontSize: 20, marginRight: 16 }}>
      TwitchPicks
    </div>
    {/* placeholder */}
   <div style={{ flex: 1 }} />


    <div style={{ display: 'flex', gap: 12 }}>
      <Favorites favoriteItems={favoriteItems} />

      {loggedIn ? (
        <Button shape="round" onClick={signoutOnClick}>Logout</Button>
      ) : (
        <>
          <Login onSuccess={signinOnSuccess} />
          <Register />
        </>
      )}
    </div>
    <style>{`
  .header-menu.ant-menu-horizontal > .ant-menu-item,
  .header-menu.ant-menu-horizontal > .ant-menu-submenu .ant-menu-submenu-title {
    color: rgba(255,255,255,0.92);
  }
  .header-menu.ant-menu-horizontal > .ant-menu-item:hover,
  .header-menu.ant-menu-horizontal > .ant-menu-submenu:hover .ant-menu-submenu-title {
    color: #e6f4ff;
  }
  .header-menu.ant-menu-horizontal > .ant-menu-item-selected {
    color: #ffffff;
    border-bottom: 2px solid #3f86ff; 
  }
`}</style>

  </Header>
</ConfigProvider>

);

}


export default PageHeader;