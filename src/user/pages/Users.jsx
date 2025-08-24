import React from 'react'

import UsersList from '../components/UsersList';

const Users = () => {
    const USERS = [{key: 100, id: 100, image: 'https://media.licdn.com/dms/image/v2/D4D03AQEU7RVb4X8vkA/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1718368176815?e=2147483647&v=beta&t=crhZwQWGLCovgjvS6IOsEXzwSjImJjQ-eQOF7nhCk-o', name: 'Fahad Taj', placeCount: 5}];
    
    return (
        <UsersList items={USERS} />
    );
}

export default Users;