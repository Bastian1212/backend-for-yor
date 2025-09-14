import { User } from "../../models/user.model.js";
import { UserException } from "../../../exceptions/UserException.js";
class UserRepository {
    async getById(id) {
        return await User.findByPk(id);
    }

    async getAllUsers() {
        return await User.findAll();
    }

    async create(data, externalId) {
        return await User.create({ ...data, externalId: externalId ?? null });
    }

    async update(id, data) {
        const user = await this.getById(id);
        if (user) {
            return await user.update(data);
        }
        throw new UserException('User not found', 404);
    }

    async deleteUser(id) {
        const user = await this.getUserById(id);
        if (user) {
            return await user.destroy();
        }
        throw new UserException('User not found', 404);
    }

    async findByEmail(email) {
        return await User.findOne({ where: { email } });
    }

    async findByExternalId(externalId) {
        return await User.findOne({ where: { externalId } });
    }

    async emailValidator(email) {
        const user = await this.findByEmail(email);
        if (user) {
            user.emailVerified = true;
            await user.save();
            return true;
        }
        throw new UserException('User not found', 404);

    }

    async isUserActiveByExternalId(externalId) {
        const user = await this.findByExternalId(externalId);
        if (user) {
            return user.isActive === true;
        }
        throw new UserException('User not found', 404);
    }

    async setActiveStatus(id, isActive) {
        const user = await this.getUserById(id);
        if (user) {
            user.isActive = isActive;
            return await user.save();
        }
        throw new UserException('User not found', 404);
    }
}

export default new UserRepository();
