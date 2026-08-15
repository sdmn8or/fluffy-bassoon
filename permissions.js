let permissions = [
    {
        role: "student",
        permission: ['caneditownprofile','candeleteownprofile','canupdatedownprofile']
    },
    {
        role: "teacher",
        permission: ['caneditresult','candeleteresult','canupdateresult']
    },
    {
        role: "management",
        permission: ['all']
    }
]

module.exports = permissions