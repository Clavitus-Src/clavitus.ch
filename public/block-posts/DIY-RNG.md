-----BEGIN PGP SIGNED MESSAGE-----
Hash: SHA512

# Building a Physical Random Number Generator with a Raspberry Pi and a Webcam

Recently I was working on a local Python API.

Its purpose was simple:

Fetch random images from Reddit by selecting random links from different subreddits.

The problem?

Python’s built-in `random` library turned out to be far more predictable than I expected. For my use case, it simply did not feel random enough.

So I asked myself:

**Why rely on pseudo-randomness when the physical world itself can generate entropy?**

And that led me to a side project.

## The Idea

I built a physical random number generator using:

* Raspberry Pi 4B (8GB RAM)
* An old office webcam
* A lava lamp as an entropy source

The webcam continuously observes the lava lamp.

Because the lava constantly moves, lighting conditions change, the background shifts, and the camera sensor itself occasionally introduces glitches and imperfections.

All of this creates physical entropy.

## How It Works

The pipeline is intentionally simple.

1. Capture the newest webcam frame
2. Extract the raw frame bytes
3. Hash the bytes using SHA256
4. Return the hash via a local API

In simple terms:

```text
camera → raw bytes → SHA256 → random output
```

No preprocessing.

No filtering.

Just physical chaos transformed into cryptographic output.

## Software Stack

Built entirely in Python.

Libraries used:

* Flask
* OpenCV (`cv2`)
* hashlib
* threading
* time

## Real World Testing

I tested the actual API directly instead of benchmarking isolated code.

### Speed Test

1000 API requests produced:

* Total time: 84.2 seconds
* Throughput: 11.87 requests per second

This suggests the system is primarily limited by webcam frame capture rather than hashing performance.

### Randomness Test

I ran three separate tests with 10,000 generated hashes each.

Run 1:

* Duplicates: 0
* Unique hashes: 10000

Run 2:

* Duplicates: 4
* Unique hashes: 9996

Run 3:

* Duplicates: 0
* Unique hashes: 10000

The few duplicates observed most likely originate from identical consecutive camera frames rather than weaknesses in the hashing process itself.

Possible causes include:

* Webcam frame buffering
* Low movement between captures
* USB webcam refresh limitations

## Why I Built It

This project started because software randomness disappointed me.

Instead of trusting deterministic pseudo random generation, I wanted randomness derived from physical processes.

Moving liquid.

Changing light.

Sensor noise.

Hardware imperfections.

Actual chaos.

## Final Thought

Most software depends on deterministic pseudo random generators.

This project reminded me of something interesting:

**Sometimes reality itself is the best random number generator.**
-----BEGIN PGP SIGNATURE-----

iQIzBAEBCgAdFiEEGXmeiQXIgsumaY5wkBpMcW/sgUUFAmpCaR0ACgkQkBpMcW/s
gUWipA//e5h9khV/uMlYbfK9hu8ztzr29SeLCz95o8Y8S3iqGQBvNtk7JWiyWPHW
fe0bQNsWmfiQHmX9vVx23OzVroCWmtncmXqsk6VRuWCBSEJeFrinzdFR6YALJL+s
zJRPaRTiPuMK+fv2zf3YQDDaeMWgJo22TDjwyCFRdOWoZkLKoJuWaAsuCJucZQ9M
E3jt6arw5A7ZpLaHeLIruQULYKimw83mSTB2j9N/YAJZBuhcc1fFoghEEYr3eaCg
hq1oqmPCsF6zThWK+6O5LFid4cU4cuWS24Th2HuDcwM1DrHpfWHc72svP8Qyvthh
R6gFhIgb+yhqdQkR+qpKO4wL+OV/nkYTMzfdGXw+1b1Jzgevj6bbjS9FuICSEOOs
F0MdIGtBBY5JwH67BYtizZJcDQQ+duypvZHg7ZB/7hh6jpt2782nNJOZ8JAO0ipt
xeN5qSdVIB7H+XSmSoSy7gUG9LSlKP75kjcBz6i5Cl0AlJXcgmQTPKo+smyEvyIw
JA/KMLecEVNPRF4BWuOhsyKfjYBLbFBNQXBwVrZy3ro1RSZlAg0ghGHUgjSPfLWA
WQEuD1kaGdnk01nrpuy3Dym+/Y9CZ8d9f0gLVZWbJtcwxUWKPSYh+MacPjrXB8s1
Q8EYIZIHNd2h5zPn8db+e8539cz+NDD8+PaqWnxhtt/encWkqoE=
=G2KP
-----END PGP SIGNATURE-----
