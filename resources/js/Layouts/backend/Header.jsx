import React from "react";
import { Link, router, usePage } from "@inertiajs/react"; // Inertia's Link component
import Dropdown from 'react-bootstrap/esm/Dropdown';

export default function Header({ onSkin, notifications }) {
  const user = usePage().props.auth.admin;

  const CustomToggle = React.forwardRef(({ children, onClick }, ref) => (
    <a
      href="#"
      ref={ref}
      onClick={(e) => {
        e.preventDefault();
        onClick(e);
      }}
      className="dropdown-link"
    >
      {children}
    </a>
  ));

  const handleLogout = (e) => {
    e.preventDefault(); // Prevent the default anchor behavior

    try {
      router.post(route('admin.logout'));
      // Optionally redirect or update the UI after successful logout
    } catch (error) {
      console.error('Logout failed:', error);
      // Optionally show an error message to the user
    }
  };

  const toggleSidebar = (e) => {
    e.preventDefault();

    const body = document.body;
    const content = document.getElementById('content'); // Content area ID
    const isOffset = body.classList.contains('sidebar-offset');

    if (isOffset) {
      body.classList.toggle('sidebar-show');
    } else {
      if (window.matchMedia('(max-width: 991px)').matches) {
        body.classList.toggle('sidebar-show');
      } else {
        body.classList.toggle('sidebar-hide');
      }
    }
    // Toggle content area based on sidebar visibility
    if (content) {
      content.classList.toggle('content-expanded');
    }
  };

  function NotificationList() {
    const notiList = notifications.map((item, key) => (
      <li className="list-group-item" key={key}>
        {/* <div className={item.status === "online" ? "avatar online" : "avatar"}>
          {item.avatar}
        </div> */}
        {item.data.order_number ?
          <Link href={route('order.show', item.data.order_number)}>
            <div className="list-group-body">
              <p>{item.data.data}</p>
              <span>{new Date(item.created_at).toLocaleString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}</span>
            </div>
          </Link> :
          <div className="list-group-body">
            <p>{item.data.data}</p>
            <span>{new Date(item.created_at).toLocaleString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}</span>
          </div>}
        {/* <Link href={route('order.show', item.data.order_number)}>
          <div className="list-group-body">
            <p>{item.data.data}</p>
            <span>{new Date(item.created_at).toLocaleString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}</span>
          </div>
        </Link> */}
      </li>
    ));

    return <ul className="list-group">{notiList}</ul>;
  }

  const skinMode = (e) => {
    e.preventDefault();
    e.target.classList.add("active");

    let node = e.target.parentNode.firstChild;
    while (node) {
      if (node !== e.target && node.nodeType === Node.ELEMENT_NODE)
        node.classList.remove("active");
      node = node.nextElementSibling || node.nextSibling;
    }

    let skin = e.target.textContent.toLowerCase();
    let HTMLTag = document.querySelector("html");

    if (skin === "dark") {
      HTMLTag.setAttribute("data-skin", skin);
      localStorage.setItem('skin-mode', skin);

      onSkin(skin);
    } else {
      HTMLTag.removeAttribute("data-skin");
      localStorage.removeItem('skin-mode');

      onSkin('');
    }
  };

  const sidebarSkin = (e) => {
    e.preventDefault();
    e.target.classList.add("active");

    let node = e.target.parentNode.firstChild;
    while (node) {
      if (node !== e.target && node.nodeType === Node.ELEMENT_NODE)
        node.classList.remove("active");
      node = node.nextElementSibling || node.nextSibling;
    }

    let skin = e.target.textContent.toLowerCase();
    let HTMLTag = document.querySelector("html");

    HTMLTag.removeAttribute("data-sidebar");

    if (skin !== "default") {
      HTMLTag.setAttribute("data-sidebar", skin);
      localStorage.setItem("sidebar-skin", skin);
    } else {
      localStorage.removeItem("sidebar-skin", skin);
    }
  };

  return (
    <div className="header-main justify-content-between px-3 px-lg-4">
      <a onClick={toggleSidebar} className="menu-link me-3 me-lg-4">
        <i className="ri-menu-2-fill"></i>
      </a>

      {/* <div className="form-search me-auto">
        <input type="text" className="form-control" placeholder="Search" />
        <i className="ri-search-line"></i>
      </div>  */}

      <div className="d-flex">

        <Dropdown className="dropdown-notification ms-3 ms-xl-4" align="end">
          <Dropdown.Toggle as={CustomToggle}>
            <small></small><i className="ri-notification-3-line"></i>
          </Dropdown.Toggle>
          <Dropdown.Menu className="mt-10-f me--10-f">
            <div className="dropdown-menu-header">
              <h6 className="dropdown-menu-title">Notifications<i className="ri-user-line"/></h6>
            </div>
            {notifications && notifications.length>0?NotificationList():(
              <div className="p-4">
                No Available Notifications
              </div>
            )}
            {/* <div className="dropdown-menu-footer">
            <a href="#">Show all Notifications</a>
          </div> */}
          </Dropdown.Menu>
        </Dropdown>

        <Dropdown className="dropdown-profile ms-3 ms-xl-4" align="end">
          <Dropdown.Toggle as={CustomToggle}>
            <div className="avatar online">
              <img src={"https://cdn.pixabay.com/photo/2012/04/26/19/43/profile-42914_1280.png"} alt="" />
            </div>
          </Dropdown.Toggle>
          <Dropdown.Menu className="mt-10-f">
            <div className="dropdown-menu-body">
              <div className="avatar avatar-xl online mb-3"><img src={"https://cdn.pixabay.com/photo/2012/04/26/19/43/profile-42914_1280.png"} alt="" /></div>
              <h5 className="mb-1 text-dark fw-semibold">{user?.name??"Test Bane"}</h5>
              <p className="fs-sm text-secondary">{user?.email??"test@test.com"}</p>
              {/* 
            <nav className="nav">
              <a href="#"><i className="ri-edit-2-line"></i> Edit Profile</a>
              <a href="#"><i className="ri-profile-line"></i> View Profile</a>
            </nav> */}
              <hr />
              <nav className="nav">
                {/* <a href="#"><i className="ri-question-line"></i> Help Center</a>
              <a href="#"><i className="ri-lock-line"></i> Privacy Settings</a>
              <a href="#"><i className="ri-user-settings-line"></i> Account Settings</a> */}
                <a href="#" onClick={e=>handleLogout(e)}><i className="ri-logout-box-r-line"></i> Log Out</a>
              </nav>
            </div>
          </Dropdown.Menu>
        </Dropdown>
      </div>
    </div>
  );
}
