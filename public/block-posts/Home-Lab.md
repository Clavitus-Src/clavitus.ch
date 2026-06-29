-----BEGIN PGP SIGNED MESSAGE-----

Hash: SHA512

  

**How it all started**

  

I was around 14 years old when I first came in touch with Linux servers. Before that, I had never really had any contact with IT or Linux. I wanted a Minecraft server for me and my friends, so I googled how to self-host one. At that age my English was so bad that I had to look up German tutorials, and believe me, it's not easy to find one that's beginner-friendly. A bit later, I successfully set up a VM in VirtualBox with Ubuntu running a Minecraft server. I had fun with it for a while, but then I decided to buy a real machine to use as my home server, so I bought an old desktop PC from Ricardo with 8 GB of RAM.

  

- ---

  

A few days later it arrived in the mail. I opened the package and my mouth started watering. I was so happy to finally have my own "server." I grabbed my install USB stick, which I had prepared two weeks before the package arrived, and immediately installed Ubuntu on it. I set a 4-digit PIN as my password (I know how stupid that is, but back then I didn't know any better) and transferred all the files from my VM to my "server." Again, it worked perfectly fine, until the IP changed. That was the moment I first came in touch with static and dynamic IP addresses. It took me about a week to figure out what the problem was and how to fix it.

  

- ---

  

Once everything was working again, I discovered all these cool open-source projects like Pi-hole, Plex (back when it felt a lot less like a subscription machine), Samba, and more. I installed almost everything I could find, and I did. But at some point I had no idea what was actually installed, and I started to notice that my system was almost 24/7 maxed out. So I asked an AI how to uninstall everything I didn't need. It gave me a command and, without questioning it, I let it run. An hour later I couldn't connect via SSH anymore. I thought I had forgotten the root password and looked up how to reset it. I could log in directly from the machine, but since I had no idea what the actual problem was, I decided to back everything up onto a USB stick and reinstall. It wasn't the first time I'd had to do that anyway. This time I decided to install Proxmox instead of Ubuntu, and thank goodness I did.

  

- ---

  

Over time, there were many more embarrassing failures. Once I hosted the DNS server for the whole family and crashed it, so nobody could do anything online until I fixed it. Another time I tried ARP spoofing my network from an LXC container that had almost no RAM. It crashed, but all the devices were still poisoned, which led to a major network outage for the whole family that lasted two weeks. Through all of this, I gradually gathered enough knowledge to stop making such costly mistakes.

  

- ---

  

In the meantime, my server moved locations multiple times because my parents always complained it was too loud. At some point I just bought a 10-metre Ethernet cable and a network switch and set everything up in my room.

  

- ---

  

For several years not much changed. Then, out of the blue, I thought it would be cool to segment the network so I'd have more freedom to experiment without affecting my parents if something went wrong. I bought a router for around 50 CHF and segmented the network so my parents' devices couldn't reach my server. Much later I added a DMZ so I could host websites from my server, like this one. Yes, you read that right: this website runs on an LXC container located on my physical server, that same crappy old machine I mentioned earlier. So you're basically virtually sitting in my stinky ass teenage room. XD

-----BEGIN PGP SIGNATURE-----

  

iQIzBAEBCgAdFiEEGXmeiQXIgsumaY5wkBpMcW/sgUUFAmpCfzEACgkQkBpMcW/s

gUUtQBAArPU/015sl4hJR+UqHO5Y5P2akOG91BKgj3UkNewVOHphTniy9G2rKxEU

+fTsNXqhermWoGu9ae9oEtt0xE+rxrg0BQHvbKeWA8iz5w1OfbEx6pIXLFE/MzTt

uIUVUotOZs6Jyu2v6qJikPKZmmEXboEbM80wdiQ7s0cKQzlXJNpEI1iYXz7vDD3N

5jTHEnIrQE533rn+XUeJsM5QJQiKXJ3S2KPjQSyw+VUqkv1wKjMK5Tkab5weTw5/

LJ7pGhPWBxb9kVsZOJx/9353Q7whmgsYswkYwAEXc+r+hrOZ+FoTFSUnt4C5T58N

qZ5yhz3uMqQoRPkKJVtdFB+v0B3NP18/1yNiDzohp25cODeFcgbPIAkisEhg5RL9

cF6rKFFhpA4k9WhaO/FSwUDTuuvzDQp0qFdgbud516ylm44xMIRp4Cvm6/CFsRaS

t7KUfQRf8cYNhI76UFQkE2CIoEomtxfpHzsKlhswk7118O/oUauIAUzKNcoqxgRv

z2FfmFY4iXSQaebW+w1Aw3oRP1DIiJ5NKMw7bPW0gX3FKnmRIyAjSyGtaMigb2oH

GAbZrO+ejLa7QFA2ijeC5FbEJcAYJQdDQpnl+bQUq5318q7ewmxTLydbgfDppws+

WTwMWK+fQKgGhCgrBjiHUvhvIjlLstQ0Uuej0tFxVYqoXlW9Sa4=

=ijIV

-----END PGP SIGNATURE-----