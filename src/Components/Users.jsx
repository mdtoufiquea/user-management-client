import React, { use, useState } from 'react';


const Users = ({usersPromise}) => {
    const initialUsers = use(usersPromise);
    const [users, setUsers] = useState(initialUsers)
    console.log(users)

    const handledAdd = e => {
        e.preventDefault();

        const name = e.target.name.value;
        const email = e.target.email.value;
        const user = {name,email}
        console.log(user)

        fetch('http://localhost:3000/users', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(user)
        }).then(res => res.json()).then(data =>{
            console.log('post method',data);
            const newUsers = [...users, data];
            setUsers(newUsers)
            e.target.reset();
        } )
    }

  
    return (
        <div>
            <div>
                <form onSubmit={handledAdd}>
                    <input name='name' type="text" />
                    <br />
                    <input  type="email" name="email" id="" />
                    <br />
                    <input type="submit" value="Add User" />
                </form>
            </div>
            <div>
                {
                    users.map(user => <p>{user.name}:{user.email}</p>)
                }
            </div>
        </div>
    );
};

export default Users;