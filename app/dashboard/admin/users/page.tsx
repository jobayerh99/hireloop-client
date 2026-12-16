
import { getUsers } from '@/lib/core/server';

const AdminUsersPage = async () => {

    const users = await getUsers()

    console.log("users", users);

    return (
        <div>
            
        </div>
    );
};

export default AdminUsersPage;