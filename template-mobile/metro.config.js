const { getDefaultConfig } = require('expo/metro-config')

const config = getDefaultConfig(__dirname)

// Append cjs, mjs, and css to default source extensions rather than overwriting
const extraExtensions = ['cjs', 'mjs', 'css']
extraExtensions.forEach(ext => {
  if (!config.resolver.sourceExts.includes(ext)) {
    config.resolver.sourceExts.push(ext)
  }
})

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === 'web' && moduleName === 'react-native/Libraries/Core/Devtools/getDevServer') {
    return { type: 'empty' }
  }
  return context.resolveRequest(context, moduleName, platform)
}

module.exports = config
