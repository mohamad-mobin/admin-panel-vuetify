<template>
  <v-app>
      

    <v-navigation-drawer
        v-model="drawer"
      fixed
      absolute
      width="200"
    >
    <template v-slot:prepend>
        <v-row class="flex-row-reverse pa-5 bg-grey-darken-3">
            <v-col class="flex justify-center items-center">
                <v-img width="30" height="30" src="https://picsum.photos/1920/1080?random" />
            </v-col>
            <v-col>
                <v-list-item-content>
                    <v-list-item-title>Mobin Rezaee</v-list-item-title>
                    <v-list-item-subtitle>Web Developer</v-list-item-subtitle>
                </v-list-item-content>
            </v-col>
        </v-row>
    </template>
    
    <v-list nav dense>
    <v-list-item link>
        <div class="d-flex ga-5 items-center">
        <v-list-item-icon>
            <v-icon>mdi-view-dashboard</v-icon>
        </v-list-item-icon>
        <v-list-item-title>Dashboard</v-list-item-title>
        </div>
    </v-list-item>

    <v-list-item link>
        <div class="d-flex ga-5 items-center">
        <v-list-item-icon>
            <v-icon>mdi-account</v-icon>
        </v-list-item-icon>
        <v-list-item-title>Profile</v-list-item-title>
        </div>
    </v-list-item>

    <v-list-item link>
        <div class="d-flex ga-5 items-center">
        <v-list-item-icon>
            <v-icon>mdi-package-variant</v-icon>
        </v-list-item-icon>
        <v-list-item-title>Products</v-list-item-title>
        </div>
    </v-list-item>

    <v-list-item link>
        <div class="d-flex ga-5 items-center">
        <v-list-item-icon>
            <v-icon>mdi-cart</v-icon>
        </v-list-item-icon>
        <v-list-item-title>Orders</v-list-item-title>
        </div>
    </v-list-item>

    <v-list-item link>
        <div class="d-flex ga-5 items-center">
        <v-list-item-icon>
            <v-icon>mdi-account-group</v-icon>
        </v-list-item-icon>
        <v-list-item-title>Users & Roles</v-list-item-title>
        </div>
    </v-list-item>

    <v-list-item link>
        <div class="d-flex ga-5 items-center">
        <v-list-item-icon>
            <v-icon>mdi-chart-bar</v-icon>
        </v-list-item-icon>
        <v-list-item-title>Analytics</v-list-item-title>
        </div>
    </v-list-item>

    <v-list-item link>
        <div class="d-flex ga-5 items-center">
        <v-list-item-icon>
            <v-icon>mdi-image-multiple</v-icon>
        </v-list-item-icon>
        <v-list-item-title>Media Library</v-list-item-title>
        </div>
    </v-list-item>

    <v-list-item link>
        <div class="d-flex ga-5 items-center">
        <v-list-item-icon>
            <v-icon>mdi-comment</v-icon>
        </v-list-item-icon>
        <v-list-item-title>Comments</v-list-item-title>
        </div>
    </v-list-item>

    <v-list-item link>
        <div class="d-flex ga-5 items-center">
        <v-list-item-icon>
            <v-icon>mdi-email</v-icon>
        </v-list-item-icon>
        <v-list-item-title>Newsletter</v-list-item-title>
        </div>
    </v-list-item>

    <v-list-item link>
        <div class="d-flex ga-5 items-center">
        <v-list-item-icon>
            <v-icon>mdi-bell</v-icon>
        </v-list-item-icon>
        <v-list-item-title>Notifications</v-list-item-title>
        </div>
    </v-list-item>

    <v-list-item link>
        <div class="d-flex ga-5 items-center">
        <v-list-item-icon>
            <v-icon>mdi-post</v-icon>
        </v-list-item-icon>
        <v-list-item-title>Posts</v-list-item-title>
        </div>
    </v-list-item>

    <v-list-item link>
        <div class="d-flex ga-5 items-center">
        <v-list-item-icon>
            <v-icon>mdi-file-document</v-icon>
        </v-list-item-icon>
        <v-list-item-title>Pages</v-list-item-title>
        </div>
    </v-list-item>

    <v-list-item link>
        <div class="d-flex ga-5 items-center">
        <v-list-item-icon>
            <v-icon>mdi-tag-multiple</v-icon>
        </v-list-item-icon>
        <v-list-item-title>Discounts</v-list-item-title>
        </div>
    </v-list-item>

    <v-list-item link>
        <div class="d-flex ga-5 items-center">
        <v-list-item-icon>
            <v-icon>mdi-cog</v-icon>
        </v-list-item-icon>
        <v-list-item-title>System Setting</v-list-item-title>
        </div>
    </v-list-item>

    </v-list>

    <template v-slot:append>
        <div class="mx-1 mb-1">
            <v-btn prepend-icon="mdi-logout" color="error" block>Log Out</v-btn>
        </div>
    </template>

    </v-navigation-drawer>

          <v-app-bar app>
        <v-app-bar-nav-icon @click="drawer = !drawer" />
        <v-toolbar-title>Admin Pannel</v-toolbar-title>

<v-menu offset-y>
  <template #activator="{ props }">
    <v-btn v-bind="props" class="d-flex align-center px-3" text>
      <v-avatar size="32">
        <v-img src="https://picsum.photos/200/200?random=1" />
      </v-avatar>
      <span class="mx-2 d-none d-md-inline">Mobin Rezaee</span>
      <v-icon>mdi-menu-down</v-icon>
    </v-btn>
  </template>

  <v-list>
    <v-list-item link>
        <div class="d-flex ga-1 items-center">
            <v-list-item-icon>
              <v-icon>mdi-account-edit</v-icon>
            </v-list-item-icon>
            <v-list-item-title>Edit Profile</v-list-item-title>
        </div>
    </v-list-item>

    <v-list-item link>
        <div class="d-flex ga-1 items-center">
            <v-list-item-icon>
              <v-icon>mdi-cog-outline</v-icon>
            </v-list-item-icon>
            <v-list-item-title>Settings</v-list-item-title>
        </div>
    </v-list-item>

    <v-list-item link>
        <div class="d-flex ga-1 items-center">
            <v-list-item-icon>
              <v-icon>mdi-translate</v-icon>
            </v-list-item-icon>
            <v-list-item-title>Language</v-list-item-title>
        </div>
    </v-list-item>
  </v-list>
</v-menu>


      </v-app-bar>

    <v-main>
      <v-container>
        

        <v-card class="pa-4">
            <v-card-title >
                <span class="text-h5">Important Users</span>
            </v-card-title>
            <div class="d-flex flex-column flex-md-row">
            <v-card-text>
                <v-row class="mb-2">
                <v-col cols="4" class="font-weight-medium text-right text-gray">
                    Name:
                </v-col>
                <v-col cols="8" class="text-left">
                    {{ texts[something - 1].name }}
                </v-col>
                </v-row>

                <v-row>
                <v-col cols="4" class="font-weight-medium text-right text-gray">
                    Email:
                </v-col>
                <v-col cols="8" class="text-left">
                    {{ texts[something - 1].email }}
                </v-col>
                </v-row>
            </v-card-text>
                <v-spacer />
            </div>
            
        </v-card>
        <v-pagination class="pt-10" v-model="something" :length="4"></v-pagination>
        
        <v-col cols="12" md="6" class="mt-5">
        <v-card class="w-100">
            <div class="d-flex py-3 justify-center">
            <v-pie
                :items="pieItems"
                :tooltip="{ subtitleFormat: '[value]%' }"
                gap="4"
                hover-scale="0"
                inner-cut="85"
                size="200"
                animation
                hide-slice
            ></v-pie>
            </div>
        </v-card>
        </v-col>


        <v-row class="pt-10">
            <v-col cols="12" sm="6" md="3">
                <v-card color="red" class="pa-2 d-flex">
                    <span class="text-h5">Account : <span class="text-h6">234</span></span>
                    <v-spacer />
                    <v-icon class="text-h4">mdi-account</v-icon>
                </v-card>
            </v-col>
            <v-col cols="12" sm="6" md="3">
                <v-card color="blue" class="pa-2 d-flex">
                    <span class="text-h5">moderators : <span class="text-h6">51</span></span>
                    <v-spacer />
                    <v-icon class="text-h4">mdi-account</v-icon>
                </v-card>
            </v-col>
            <v-col cols="12" sm="6" md="3">
                <v-card color="green" class="pa-2 d-flex">
                    <span class="text-h5">guests : <span class="text-h6">1129</span></span>
                    <v-spacer />
                    <v-icon class="text-h4">mdi-account</v-icon>
                </v-card>
            </v-col>
            <v-col cols="12" sm="6" md="3">
                <v-card color="yellow" class="pa-2 d-flex">
                    <span class="text-h5">owners : <span class="text-h6">1</span></span>
                    <v-spacer />
                    <v-icon class="text-h4">mdi-account</v-icon>
                </v-card>
            </v-col>
        </v-row>
        <v-divider class="mt-5"></v-divider>
        
        <v-card class="mt-5 pa-5">
            <v-card-item>
                <div class="d-flex flex-column flex-md-row items-center ga-5">
                    <p class="text-h4 py-5">Users List</p>

                 <v-btn color="primary" @click="dialog = true">
                    Add New User
                </v-btn>
                    <v-spacer />
                    
                    <v-text-field class="w-100 w-md-auto" v-model="searchInput" label="search" placeholder="search in table"></v-text-field>
                </div>
            </v-card-item>
            

            <v-data-table
            :items="users"
            :headers="headers"
            :items-per-page="5"
            :search="search"
            >
    
            <template #item.gender="{ item }">
                <v-chip
                :color="item.gender === 1 ? 'blue' : 'pink'"
                >
                {{ item.gender === 1 ? 'man' : 'woman' }}
                </v-chip>
            </template>
            
            <template #item.remove="{ item }">
                <v-btn @click="removeUser(item)" color="error">
                    <v-icon>mdi-delete</v-icon>
                </v-btn>
            </template>
            </v-data-table>

            <v-dialog v-model="dialog">
                <v-card class="pa-5">
                    <v-row>
                        <v-col cols="12" md="6" lg="4">
                            <v-text-field v-model="newUser.username" label="username"></v-text-field>
                        </v-col>
                        <v-col cols="12" md="6" lg="4">
                            <v-text-field v-model="newUser.name" label="name"></v-text-field>
                        </v-col>
                        <v-col cols="12" md="6" lg="4">
                            <v-text-field v-model="newUser.email" label="email"></v-text-field>
                        </v-col>
                        <v-col cols="12" md="6" lg="4">
                            <v-select
                            v-model="newUser.gender"
                            label="Select"
                            item-title="text"
                            item-value="value"
                            :items="[
                                {text: 'مرد', value:1},
                                {text: 'زن', value:2},
                            ]"
                            ></v-select>
                        </v-col>
                    </v-row>

                    <v-btn @click="addToUser" class="w-50" color="success">submit</v-btn>
                </v-card>
            </v-dialog>

        </v-card>

      </v-container>
    </v-main>

<v-footer color="" class="pa-8">
  <v-container>
    <v-row class="text-center text-md-left">
      <!-- ستون 1: توضیح کوتاه -->
      <v-col cols="12" md="4">

      </v-col>

      <!-- ستون 2: لینک‌ها -->
      <v-col cols="12" md="4">
        <h4 class="mb-4">Quick Links</h4>
    <v-list dense>
    <v-list-item link>
        <v-list-item-title>Home</v-list-item-title>
    </v-list-item>
    <v-list-item link>
        <v-list-item-title>About Us</v-list-item-title>
    </v-list-item>
    <v-list-item link>
        <v-list-item-title>Services</v-list-item-title>
    </v-list-item>
    <v-list-item link>
        <v-list-item-title>Contact Us</v-list-item-title>
    </v-list-item>
    </v-list>

      </v-col>

      <!-- ستون 3: شبکه‌های اجتماعی -->
      <v-col cols="12" md="4">
        <h4 class="mb-4">Follow Us</h4>
        <v-btn class="ml-2" icon color="blue">
          <v-icon>mdi-facebook</v-icon>
        </v-btn>
        <v-btn class="ml-2" icon color="light-blue">
          <v-icon>mdi-twitter</v-icon>
        </v-btn>
        <v-btn class="ml-2" icon color="pink">
          <v-icon>mdi-instagram</v-icon>
        </v-btn>
        <v-btn class="ml-2" icon color="red">
          <v-icon>mdi-youtube</v-icon>
        </v-btn>
      </v-col>
    </v-row>

    <v-divider class="my-6"></v-divider>

    <v-row justify="center">
      <span>© 2025 My Company. All rights reserved.</span>
    </v-row>
  </v-container>
</v-footer>

  </v-app>
</template>

<script>
import { VPie } from 'vuetify/labs/VPie'

export default {
  data() {
    return {
        dialog : false,
        drawer : false,
        search : '',
        searchInput : '',
        something : 1,
        newUser:{
            username:'', name:'', email:'', gender:'',
        },
        headers:[
            {title: 'UserName', key:'username'},
            {title: 'Name', key:'name'},
            {title: 'Email', key:'email'},
            {title: 'Gender', key:'gender'},
            {title: 'Remove', key:'remove'},
        ],
        pieItems:[
            { key: 1, title: 'Admins', value: 52.3, color: '#13475c' },
    { key: 2, title: 'Moderators', value: 11.6, color: '#006c71' },
    { key: 3, title: 'Users', value: 6.2, color: '#008e59' },
    { key: 4, title: 'Guests', value: 3.0, color: '#ffa600' },
    { key: 5, title: 'Pending', value: 26.9, color: '#6662' },
        ],
        texts:[
            {name: 'Ladan Shams',username:'zen_coder', email:'ladan.shams@example.com'},
            {name: 'Farhad Etemadi',username:'motion_mind', email:'farhad.etemadi@example.com'},
            {name: 'Navid Azimi',username:'syntax_sage', email:'navid.azimi@example.com'},
            {name: 'Mahsa Jalali',username:'light_trace', email:'mahsa.jalali@example.com'},
        ],
        users:[
            { username: "poet_soul", name: "Ali Reza", email: "ali.reza@example.com", gender: 1 },
            { username: "design_mystic", name: "Sara Nazari", email: "sara.nazari@example.com", gender: 2 },
            { username: "code_dreamer", name: "Mehdi Kiani", email: "mehdi.kiani@example.com", gender: 1 },
            { username: "mindful_artist", name: "Niloofar Jafari", email: "niloofar.jafari@example.com", gender: 2 },
            { username: "pixel_wanderer", name: "Reza Moradi", email: "reza.moradi@example.com", gender: 1 },
            { username: "svg_alchemist", name: "Tara Ghasemi", email: "tara.ghasemi@example.com", gender: 2 },
            { username: "logic_poet", name: "Omid Rahimi", email: "omid.rahimi@example.com", gender: 1 },
            { username: "zen_coder", name: "Ladan Shams", email: "ladan.shams@example.com", gender: 2 },
            { username: "dream_loop", name: "Farhad Etemadi", email: "farhad.etemadi@example.com", gender: 1 },
            { username: "canvas_muse", name: "Shirin Khosravi", email: "shirin.khosravi@example.com", gender: 2 },
            { username: "byte_blossom", name: "Kian Zarei", email: "kian.zarei@example.com", gender: 1 },
            { username: "echo_frame", name: "Raha Mohammadi", email: "raha.mohammadi@example.com", gender: 2 },
            { username: "syntax_sage", name: "Navid Azimi", email: "navid.azimi@example.com", gender: 1 },
            { username: "aura_script", name: "Yasmin Fathi", email: "yasmin.fathi@example.com", gender: 2 },
            { username: "cloud_verse", name: "Sina Ghodrati", email: "sina.ghodrati@example.com", gender: 1 },
            { username: "motion_mind", name: "Elham Ranjbar", email: "elham.ranjbar@example.com", gender: 2 },
            { username: "glyph_guardian", name: "Arman Tavakoli", email: "arman.tavakoli@example.com", gender: 1 },
            { username: "light_trace", name: "Mahsa Jalali", email: "mahsa.jalali@example.com", gender: 2 },
            { username: "form_finder", name: "Hossein Karimi", email: "hossein.karimi@example.com", gender: 1 },
            { username: "soul_pixel", name: "Negar Ahmadi", email: "negar.ahmadi@example.com", gender: 2 },
        ],
        values: [10, 20, 15, 30, 25, 35, 40]
    };
  },
  watch:{
    searchInput(newVal, oldVal){
        if(newVal === 'woman'){
            this.search = "2"
            return;
        } else if (newVal === 'man'){
            this.search = "1"
            return;
        }
        this.search = newVal   
    }
  },
  methods:{
    addToUser(){
        this.dialog = false
        this.users.push(this.newUser)
        this.newUser = {
            username:'', name:'', email:'', gender:'',
        }
    },
    removeUser(item){
        this.users = this.users.filter(user => user !== item )
    }
  },
  components: {
    VPie,
  },
};
</script>
