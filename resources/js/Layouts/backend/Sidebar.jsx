import React, { Component } from "react";
import { Link } from "@inertiajs/react";
import PerfectScrollbar from "react-perfect-scrollbar";
import {
    dashboardMenu,
    configurationMenu,
    contentMenu,
    leadsMenu
} from "@/Pages/backend/Data/Menu";

export default class Sidebar extends Component {
    toggleFooterMenu = (e) => {
        e.preventDefault();
        let parent = e.target.closest(".sidebar");
        parent.classList.toggle("footer-menu-show");
    }

    render() {
        return (
            <div className="sidebar shadow">
                <div className="sidebar-header">
                    <Link href={route('admin.dashboard')} className="sidebar-logo font-bold">D&S Clothing</Link>
                </div>
                <PerfectScrollbar className="sidebar-body" ref={ref => this._scrollBarRef = ref}>
                    <SidebarMenu onUpdateSize={() => this._scrollBarRef.updateScroll()} userRole={this.props.userRole} access={this.props.access}/> {/* Pass userRole */}
                </PerfectScrollbar>

            </div>
        );
    }
}

class SidebarMenu extends Component {
    populateMenu = (m) => {
        const access = this.props.access
        
        const menu = m.map((m, key) => {

            const isVisible = access?.[m.label.toLowerCase().replace(/ /g, "_")] ?? true;

            // Skip rendering the item if it is not visible
            if (!isVisible) return null;
            
            let sm;
            if (m.submenu) {
                sm = m.submenu.map((sm, key) => {

                    const isVisibleSubMenu = access?.[sm.label.toLowerCase().replace(/ /g, "_")] ?? true;
                    
                    if(!isVisibleSubMenu) return null;

                    return (
                        <Link href={sm.link} className="nav-sub-link" key={key}>{sm.label}</Link>
                    )
                });
            }

            return (
                <li key={key} className="nav-item">
                    {(!sm) ? (
                        <Link href={m.link} className="nav-link"><i className={m.icon}></i> <span>{m.label}</span></Link>
                    ) : (
                        <div onClick={this.toggleSubMenu} className="nav-link has-sub"><i className={m.icon}></i> <span>{m.label}</span></div>
                    )}
                    {m.submenu && <nav className="nav nav-sub">{sm}</nav>}
                </li>
            );
        });

        return (
            <ul className="nav nav-sidebar">
                {menu}
            </ul>
        );
    }

    toggleMenu = (e) => {
        e.preventDefault();
        let parent = e.target.closest('.nav-group');
        parent.classList.toggle('show');
        this.props.onUpdateSize();
    }

    toggleSubMenu = (e) => {
        e.preventDefault();
        let parent = e.target.closest('.nav-item');
        let node = parent.parentNode.firstChild;

        while (node) {
            if (node !== parent && node.nodeType === Node.ELEMENT_NODE)
                node.classList.remove('show');
            node = node.nextElementSibling || node.nextSibling;
        }

        parent.classList.toggle('show');
        this.props.onUpdateSize();
    }

    render() {

        const userRole = this.props.userRole;

        return (
            <React.Fragment>
                <div className="nav-group show">
                    <div className="nav-label" onClick={this.toggleMenu}>Home</div>
                    {this.populateMenu(dashboardMenu)}
                </div>

                <div className="nav-group show">
                    <div className="nav-label" onClick={this.toggleMenu}>CMS</div>
                    {this.populateMenu(contentMenu)}
                </div>

                <div className="nav-group show">
                    <div className="nav-label" onClick={this.toggleMenu}>Leads</div>
                    {this.populateMenu(leadsMenu)}
                </div>

                {userRole === "super_admin" && (
                    <div className="nav-group show">
                        <div className="nav-label" onClick={this.toggleMenu}>Configuration</div>
                        {this.populateMenu(configurationMenu)}
                    </div>
                )}

            </React.Fragment>
        );
    }
}

window.addEventListener("click", function (e) {
    // Close sidebar footer menu when clicked outside of it
    let tar = e.target;
    let sidebar = document.querySelector(".sidebar");
    if (!tar.closest(".sidebar-footer") && sidebar) {
        sidebar.classList.remove("footer-menu-show");
    }

    // Hide sidebar offset when clicked outside of sidebar
    if (!tar.closest(".sidebar") && !tar.closest(".menu-link")) {
        document.querySelector("body").classList.remove("sidebar-show");
    }
});

window.addEventListener("load", function () {
    let skinMode = localStorage.getItem("sidebar-skin");
    let HTMLTag = document.querySelector("html");

    if (skinMode) {
        HTMLTag.setAttribute("data-sidebar", skinMode);
    }
});
