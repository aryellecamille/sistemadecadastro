class ValidacaoErro extends Error {
    constructor(campo, mensagem) {
        super(mensagem);
        this.campo = campo;
        this.name = "ValidacaoErro";
    }
}

const form = document.getElementById("cadastroForm");
const mensagemSucesso =
    document.getElementById(
        "mensagemSucesso"
    );

form.addEventListener(
    "submit",
    function (event) {
        event.preventDefault();

        limparMensagens();

        const nome =
            document
                .getElementById("nome")
                .value.trim();

        const usuario =
            document
                .getElementById(
                    "usuario"
                )
                .value.trim();

        const senha =
            document
                .getElementById("senha")
                .value.trim();

        const email =
            document
                .getElementById("email")
                .value.trim();

        const dataNascimento =
            document.getElementById(
                "dataNascimento"
            ).value;

        let possuiErro = false;

        try {
            validarNome(nome);
        } catch (erro) {
            tratarErro(erro);
            possuiErro = true;
        }

        try {
            validarUsuario(usuario);
        } catch (erro) {
            tratarErro(erro);
            possuiErro = true;
        }

        try {
            validarSenha(senha);
        } catch (erro) {
            tratarErro(erro);
            possuiErro = true;
        }

        try {
            validarEmail(email);
        } catch (erro) {
            tratarErro(erro);
            possuiErro = true;
        }

        try {
            validarIdade(
                dataNascimento
            );
        } catch (erro) {
            tratarErro(erro);
            possuiErro = true;
        }

        if (!possuiErro) {
            mensagemSucesso.textContent =
                "Cadastro realizado com sucesso!";

            mensagemSucesso.style.display =
                "block";

            form.reset();
        }
    }
);

function validarNome(nome) {
    if (!nome) {
        throw new ValidacaoErro(
            "nome",
            "O nome é obrigatório."
        );
    }

    if (nome.length < 3) {
        throw new ValidacaoErro(
            "nome",
            "O nome deve ter pelo menos 3 letras."
        );
    }
}

function validarUsuario(
    usuario
) {
    if (!usuario) {
        throw new ValidacaoErro(
            "usuario",
            "O usuário é obrigatório."
        );
    }

    if (usuario.length < 4) {
        throw new ValidacaoErro(
            "usuario",
            "O usuário deve ter pelo menos 4 caracteres."
        );
    }
}

function validarSenha(senha) {
    if (!senha) {
        throw new ValidacaoErro(
            "senha",
            "A senha é obrigatória."
        );
    }

    if (senha.length < 6) {
        throw new ValidacaoErro(
            "senha",
            "A senha deve ter pelo menos 6 caracteres."
        );
    }
}

function validarEmail(email) {
    if (!email) {
        throw new ValidacaoErro(
            "email",
            "O email é obrigatório."
        );
    }

    const regexEmail =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
        !regexEmail.test(email)
    ) {
        throw new ValidacaoErro(
            "email",
            "Digite um email válido."
        );
    }
}

function validarIdade(
    dataNascimento
) {
    if (!dataNascimento) {
        throw new ValidacaoErro(
            "dataNascimento",
            "A data de nascimento é obrigatória."
        );
    }

    const hoje = new Date();

    const nascimento =
        new Date(dataNascimento);

    if (nascimento > hoje) {
        throw new ValidacaoErro(
            "dataNascimento",
            "A data não pode ser futura."
        );
    }

    if (
        nascimento.getFullYear() <
        1900
    ) {
        throw new ValidacaoErro(
            "dataNascimento",
            "Digite uma data válida."
        );
    }

    let idade =
        hoje.getFullYear() -
        nascimento.getFullYear();

    const mes =
        hoje.getMonth() -
        nascimento.getMonth();

    if (
        mes < 0 ||
        (mes === 0 &&
            hoje.getDate() <
            nascimento.getDate())
    ) {
        idade--;
    }

    if (idade < 18) {
        throw new ValidacaoErro(
            "dataNascimento",
            "É necessário ter 18 anos ou mais."
        );
    }
}

function tratarErro(erro) {
    if (
        erro instanceof
        ValidacaoErro
    ) {
        mostrarErro(
            erro.campo,
            erro.message
        );
    }
}

function mostrarErro(
    campo,
    mensagem
) {
    document.getElementById(
        `erro-${campo}`
    ).textContent = mensagem;
}

function limparMensagens() {

    const erros =
        document.querySelectorAll(
            ".erro"
        );

    erros.forEach((erro) => {
        erro.textContent = "";
    });

    mensagemSucesso.textContent =
        "";

    mensagemSucesso.style.display =
        "none";
}