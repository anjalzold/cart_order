// export function isAdmin(request: Request): boolean
// 1. read process.env.ADMIN_PASSWORD
// 2. if it is missing/empty -> return false   (nobody gets in if it isn't set up)
// 3. return request.headers.get("x-admin-password") === adminPassword

export function isAdmin(request:Request):boolean{

const password = process.env.ADMIN_PASSWORD
if(!password){
    return false
}
return request.headers.get("x-admin-password") === password
}