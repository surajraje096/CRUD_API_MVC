const user = require('../models/user');

exports.getAllUsers = (req, res) => {
   user.findAll()
    .then(users => res.json(users))
    .catch(error => res.status(500).json({ message: 'Internal server error' }));
}

exports.createuser = async (req, res) => {
    const { first_name, last_name, email } = req.body;
try {
    const newUser = await user.create({
        first_name,
        last_name,
        email
    });
    console.log('User created:', newUser); // Add this line for debugging

    res.status(201).json({
        message: 'User created successfully',
        newuser: newUser
    });

}catch (error) {
    res.status(500).json({
        message: 'Internal server error',
        error: error.message
    });
  }

}

exports.getUserById = async (req, res) => {
    const { id } = req.params;

    try {
        const userToFind = await user.findByPk(id);
        if (!userToFind) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(userToFind);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
}


exports.updateUser = async (req, res) => {
    const { id } = req.params;
    const { first_name, last_name, email } = req.body;

    try {
        const userToUpdate = await user.findByPk(id);
        if (!userToUpdate) {
            return res.status(404).json({ message: 'User not found' });
        }

        userToUpdate.first_name = first_name;
        userToUpdate.last_name = last_name;
        userToUpdate.email = email;

        await userToUpdate.save();

        res.json({
            message: 'User updated successfully',
            updatedUser: userToUpdate
        });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
}

exports.deleteUser = async (req, res) => {
    const { id } = req.params;

    try {
        const userToDelete = await user.findByPk(id);
        if (!userToDelete) {
            return res.status(404).json({ message: 'User not found' });
        }

        await userToDelete.destroy();

        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
}