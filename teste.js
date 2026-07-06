let contacts = [
  { name: "Wesley", number: "123-456-7890" },
  { name: "Jane", number: "098-765-4321" },
  { name: "Bob", number: "555-555-5555" },
  { name: "Alice", number: "111-111-1111" },
  { name: "Charlie", number: "222-222-2222" },
  { name: "David", number: "333-333-3333" },
  { name: "Emily", number: "444-444-4444" },
  { name: "Frank", number: "555-555-5555" },
  { name: "Grace", number: "666-666-6666" },
  { name: "Hannah", number: "777-777-7777" },
  { name: "Ian", number: "888-888-8888" },
  { name: "Jack", number: "999-999-9999" },
  { name: "Karen", number: "000-000-0000" },
  { name: "Liam", number: "111-222-3333" },
];

let p = document.getElementById("p");
let input = document.getElementById("searchInput");

function searchContacts() {
  for (let i = 0; i < contacts.length; i++) {
    if (input.value.toLowerCase() === contacts[i].name.toLowerCase()) {
      p.innerHTML = `Contato encontrado: ${contacts[i].name}, Número: ${contacts[i].number}`;
      break;
    } else {
      p.innerHTML = "Contato não encontrado.";
    }
  }
}
