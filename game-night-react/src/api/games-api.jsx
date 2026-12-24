export const getGames = async () => {
    const response = await fetch(
        `http://localhost:8080/api/games`, {
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return response.json();
};

export const addGame = async(data) => {
    const res = await fetch(
        `http://localhost:8080/api/games`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        }
    )
        return res.json();
};


export const deleteGame = async (id) => {
    const res =  fetch(
        `http://localhost:8080/api/games/${id}`,
        {
            method: 'DELETE',
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return res;
};


export const updateGame = async (data) => {
    const res = await fetch(
        `http://localhost:8080/api/games/${data._id}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        }
    )
        return res.json();
};


export const login = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });
    return response.json();
};

export const signup = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users?action=register', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });
    return response.json();
};

export const getGame = (args) => {
    const [, idPart] = args.queryKey;
    const { id } = idPart;
    return fetch(
        `http://localhost:8080/api/games/${id}`, {
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    ).then((response) => {
        if (!response.ok) {
            return response.json().then((error) => {
                throw new Error(error.msg || "Something went wrong");
            });
        }
        return response.json();
    })
    .catch((error) => {
        throw error
    });
};
export const getTonight = async () => {
    const response = await fetch(
        `http://localhost:8080/api/games/tonight`, {
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return response.json();
};

export const addToTonight = async (id) => {
    const res = await fetch(
        `http://localhost:8080/api/games/tonight`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify({ id: id })
        }
    )
    return res.json();
};

export const removeFromTonight = async (id) => {
    const res = await fetch(
        `http://localhost:8080/api/games/tonight/${id}`,
        {
            method: 'DELETE',
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return res.json();
};

export const clearTonight = async () => {
    const res = await fetch(
        `http://localhost:8080/api/games/tonight`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify({ tonight: [] })
        }
    )
    return res.json();
};