let soma = 0;
let total = ""
for (let i = 1; i <= 10; i++) {
        total += `${soma} +  ${i} = ${soma+i}  `;
        soma = soma + i;
    }
    alert(total);