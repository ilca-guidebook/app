# ILCA Guidebook

Mobile app for the Israel Climbers Association built with Expo/React Native.

## Architecture

| Component | Tech | Hosting |
|-----------|------|---------|
| Mobile App | React Native + Expo | App Store / Play Store |
| Server | Node.js | Heroku |
| Database | MongoDB | Freemium MongoDB Atlas |
| Route Editor | Web app | GitHub Pages |

## Requirements

- Node.js 20.x
- Yarn
- Expo Go app and account(free) on your device 

## Getting Started

```bash
yarn install
# if on same wifi 
yarn start 

# if not on same wifi
yarn start --tunnel
```

## Local Development

To run with a local backend:
1. Clone [ilca-guidebook/server](https://github.com/ilca-guidebook/server)
2. Follow the server setup instructions
3. Set the EXPO_PUBLIC_API_URL in .env file to the localhost server endoint (localhost:3000)

**Test credentials:** ID `010101010` | Date Of Birth `01.01.1991`
