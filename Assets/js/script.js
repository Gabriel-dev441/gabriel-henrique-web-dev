// CÓDIGO JAVASCRIPT PARA ANIMAÇÕES DE DESLIZAR NO CONTEÚDO DA PÁGINA
document.addEventListener("DOMContentLoaded", () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('ativo');
            } else {
                entry.target.classList.remove('ativo');
            }
        });
    }, {
        threshold: 0.15
    });

    const elementosParaAnimar = document.querySelectorAll('.animar-scroll');
    
    elementosParaAnimar.forEach(el => observer.observe(el));
});

// CÓDIGO QUE FAZ O EFEITO DE TEXTO DIGITANDO AO ABRIR OU ATUALIZAR A PÁGINA
const elem1 = document.getElementById("linha1");
  const elem2 = document.getElementById("linha2");
  const elem3 = document.getElementById("paragrafo");
  
  const texto1 = "Olá, eu sou o ";
  const texto2 = "Gabriel Henrique";
  const texto3 = "Técnico em Desenvolvimento de Sistemas focado em Front-end. Criando projetos modernos com HTML, CSS e JavaScript e pronto para o mercado de trabalho.";
  
  let i = 0;
  let j = 0;
  let k = 0;

  
  function digitarLinha1() {
    elem1.classList.add("cursor");
    if (i < texto1.length) {
      elem1.innerHTML += texto1.charAt(i);
      i++;
      setTimeout(digitarLinha1, 80); 
    } else {
      elem1.classList.remove("cursor");
      setTimeout(digitarLinha2, 300); 
    }
  }

  
  function digitarLinha2() {
    elem2.classList.add("cursor");
    if (j < texto2.length) {
      elem2.innerHTML += texto2.charAt(j);
      j++;
      setTimeout(digitarLinha2, 100); 
    } else {
      elem2.classList.remove("cursor");
      setTimeout(digitarParagrafo, 500); 
    }
  }

 
  function digitarParagrafo() {
    elem3.classList.add("cursor");
    if (k < texto3.length) {
      elem3.innerHTML += texto3.charAt(k);
      k++;
      setTimeout(digitarParagrafo, 30); 
    } else {
      setTimeout(() => {
        elem3.classList.remove("cursor");
      }, 3000);
    }
  }

  window.onload = digitarLinha1;