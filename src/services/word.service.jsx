import api from "./api.service";

export const validateWord = async (word) => {
    const response = await api.get('/api/validate', {
        params: {
            word: word
        }
    });

    return response.data;
};