/** @type {import('next').NextConfig} */

// this function works for the get request for the avater incase the referrerPolicy prop does not work in Dropdownmenu/Avater from radix-ui. after it is set, restart the server.
const nextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "referrer-policy",
            value: "no-referrer",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
