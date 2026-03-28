
function processUser(user) {
    // BUG: If user is null, this will crash the whole app!
    console.log("Processing: " + user.name); 
    
    // LOGIC BUG: This comparison uses '=' instead of '==='
    if (user.role = 'admin') { 
        console.log("User is admin");
    }
}

processUser(null);