const users = [
  { name: "Rahul Singh",
    pic: "https://i.pinimg.com/736x/b0/bb/8b/b0bb8bd5446b8343fd3ae0f498aa90e5.jpg",
    bio: "Silent chaos in a loud world 🖤"
  },
  { name: "Aarav Mehta",
    pic: "https://i.pinimg.com/736x/58/36/4b/58364b97bba4c044562b44d6df4010ae.jpg",
    bio: "Echoes of calm in crowded rooms 🖤"
  },
  { name: "Ishita Sharma",
    pic: "https://i.pinimg.com/736x/d3/af/44/d3af44bf28fa61f22c6fa9b5576879ef.jpg",
    bio: "Storm eyes, quiet soul 🖤"
  },
  { name: "Priya Verma",
    pic: "https://i.pinimg.com/1200x/75/dd/31/75dd31f852c09b7502ea03e10a31adf4.jpg",
    bio: "Soft words, heavy thoughts 🖤"
  },
  { name: "Vivaan Kapoor",
    pic: "https://i.pinimg.com/736x/58/36/4b/58364b97bba4c044562b44d6df4010ae.jpg",
    bio: "Moonlit mind, midnight heart 🖤"
  },
  { name: "Aanya Nair",
    pic: "https://i.pinimg.com/736x/35/ea/f2/35eaf2aadaf882472472b6c9534a52f4.jpg",
    bio: "Whispers louder than noise 🖤"
  },
  { name: "Kunal Rathore",
    pic: "https://i.pinimg.com/1200x/5e/3f/55/5e3f5517f311900d0bf5f0dbb04f165f.jpg",
    bio: "Peace stitched with thunder 🖤"
  },
  { name: "Neha Bansal",
    pic: "https://i.pinimg.com/736x/ac/31/54/ac3154c68893351d28f566715bd083e6.jpg",
    bio: "Calm waves, deep waters 🖤"
  },
  { name: "Aditya Rao",
    pic: "https://i.pinimg.com/736x/7a/e5/4c/7ae54cd93f3909858f19595247e5b1ce.jpg",
    bio: "Silent edges, sharp truth 🖤"
  },
  { name: "Simran Kaur",
    pic: "https://i.pinimg.com/736x/9f/80/9b/9f809b604adb8db537c964988b5f42bc.jpg",
    bio: "Petals over broken glass 🖤"
  },
  { name: "Riya Malhotra",
    pic: "https://i.pinimg.com/736x/95/3e/10/953e102ffd6fe19892bd5454c7a76c53.jpg",
    bio: "Quiet rebellions, steady pulse 🖤"
  },
  { name: "Arjun Patel",
    pic: "https://i.pinimg.com/1200x/cd/b7/01/cdb701790d9ef539c91d59f4b6e574d6.jpg",
    bio: "Light footsteps, heavy skies 🖤"
  },
  { name: "Kriti Joshi",
    pic: "https://i.pinimg.com/736x/ec/a5/c5/eca5c5e5923a4ee54c41108c8c61ec06.jpg",
    bio: "Softer than storms, stronger than silence 🖤"
  },
  { name: "Devansh Jain",
    pic: "https://i.pinimg.com/736x/21/b1/05/21b10596de6c65534d8ff22ae4b1ac98.jpg",
    bio: "Dust and daylight in my veins 🖤"
  },
  { name: "Ananya Iyer",
    pic: "https://i.pinimg.com/736x/cb/71/ba/cb71bae2ca82f5e835a2df0306c00b5d.jpg",
    bio: "Warm tea, cold horizons 🖤"
  },
  { name: "Kabir Choudhary",
    pic: "https://i.pinimg.com/1200x/54/3b/17/543b1709de6fc0ae7d3ba89832025c5c.jpg",
    bio: "Fireflies in a blackout 🖤"
  },
  { name: "Tanya Gupta",
    pic: "https://i.pinimg.com/736x/99/c3/fa/99c3fa813967863c4590d2c4d4339ce5.jpg",
    bio: "Hushed thunder under skin 🖤"
  },
  { name: "Manav Bhatt",
    pic: "https://i.pinimg.com/736x/7a/60/58/7a60587d8ceed50e2093e184b7356dc8.jpg",
    bio: "Midnight thoughts, sunrise face 🖤"
  },
  { name: "Sakshi Desai",
    pic: "https://i.pinimg.com/736x/79/31/71/793171a0337e35a6ea201e158105e1b3.jpg",
    bio: "Velvet calm, iron spine 🖤"
  },
  { name: "Rohit Menon",
    pic: "https://i.pinimg.com/736x/76/81/46/7681464f5eebdc3b5707ea12a3a0418f.jpg",
    bio: "Quiet gravity, loud dreams 🖤"
  }
];

function showUsers(arr){
    arr.forEach(function(user){
        
        const target = document.querySelector(".cards"); 

        const card = document.createElement('div');
        card.className = 'card';

        const img = document.createElement('img');
        img.className = 'bg-img';
        img.src = user.pic;
        img.alt = 'Background image';

        const blurred = document.createElement('div');
        blurred.style.backgroundImage = `url('${user.pic}')`;
        blurred.className = 'blurred-layer';

        const content = document.createElement('div');
        content.className = 'content';

        const h3 = document.createElement('h3');
        h3.textContent = user.name;

        const p = document.createElement('p');
        p.textContent = user.bio;

        
        content.appendChild(h3);
        content.appendChild(p);

        card.appendChild(img);
        card.appendChild(blurred);
        card.appendChild(content);

        
        target.appendChild(card);

        });
}
showUsers(users);

let inp = document.querySelector(".inp");
const debouncedSearch = debounce(function() {
    let newUsers = users.filter((user) => {
        return user.name.toLowerCase().includes(inp.value.toLowerCase());
    });
    document.querySelector(".cards").innerHTML = "";
    showUsers(newUsers);
}, 500); 

inp.addEventListener("input", debouncedSearch);

function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

