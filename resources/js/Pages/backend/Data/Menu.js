
const dashboardMenu = [
  {
    "label": "Dashboard",
    'link': '/admin/dashboard',
    'icon': 'ri-dashboard-line'
  },
  {
    "label": "Orders",
    'link': '/admin/orders',
    'icon': 'ri-file-list-3-line'
  },
  {
    "label": "Products",
    'icon': 'ri-shopping-bag-3-line',
    'submenu': [
      {
        "label": "Add Products",
        "link": "/admin/products/create",
      },
      {
        "label": "Manage Products",
        "link": "/admin/products",
      },
      {
        "label": "Trashed Products",
        "link": "/admin/products/trashed",
      },
      {
        "label":'Vouchers',
        "link": "/admin/vouchers",
      },
      {
        "label": "Reviews",
        "link": "/admin/reviews",
      },
    ]
  },
  {
    "label": "Component",
    'icon': 'ri-apps-line',
    'link': '/admin/components'
  },


];



const contentMenu = [
  {
    "label": "Banner",
    'link': '/admin/banners',
    'icon': 'ri-image-line',
  },
  {
    "label": "Pages",
    'icon': 'ri-pages-line',
    "submenu": [
      {
        "label": "About Us",
        "link": "/admin/about-us",
      },
      // {
      //   'label': "Features",
      //   'link': '/admin/features',
      //   'icon': 'ri-shopping-bag-3-line',
      // },
      {
        'label': "Footer",
        'link': '/admin/footers',
      },
      {
        "label": "Privacy Policy",
        "link": "/admin/privacy-policy",
      },
      {
        'label': "Return Policy",
        'link': '/admin/return-policy',
      },
      {
        'label': "Terms and Condition",
        'link': '/admin/terms-and-condition',
      },
      {
        "label": "FAQ",
        "link": "/admin/faqs",
      },
    ]
  },
  {
    'label': "Sliders",
    'link': '/admin/sliders',
    'icon': 'ri-slideshow-3-line',
  },
  {
    'label': "Sections",
    'link': '/admin/sections',
    'icon': 'ri-node-tree',
  },

  
  {
    'label': "Menu",
    'link': '/admin/menu-items',
    'icon': 'ri-menu-unfold-line',
  },


]

const leadsMenu = [
  {
    "label": "Newsletter",
    'link': '/admin/newsletters',
    'icon': 'ri-newspaper-line'
  },
  {
    "label": "Messages",
    'link': '/admin/contacts',
    'icon': 'ri-mail-line'
  },
]


const configurationMenu = [
  {
    "label": "System Settings",
    'icon': 'ri-settings-3-line',
    "link": '/admin/system-settings',
  },

]

export { dashboardMenu, configurationMenu, contentMenu, leadsMenu,  };