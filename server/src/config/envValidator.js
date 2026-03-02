/**
 * Validate presence of required environment variables
 */
const requiredEnvs = [
    'PORT',
    'MONGODB_URI',
    'JWT_SECRET',
    'JWT_EXPIRES_IN',
    'NODE_ENV'
];

module.exports = () => {
    const missing = [];
    requiredEnvs.forEach(env => {
        if (!process.env[env]) {
            missing.push(env);
        }
    });

    if (missing.length > 0) {
        console.error(`❌ MISSION CRITICAL: Following environment variables are missing: ${missing.join(', ')}`);
        process.exit(1); // Exit if critical config is missing
    } else {
        console.log('✅ Environment check: All variables present.');
    }
};
