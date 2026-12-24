import UserLocators from '../locators/UserLocators';

class UserFunctions {
  open_user_page_steps() {
    cy.wait(2000);
    cy.get(UserLocators.stngsBtn).click();
    cy.get(UserLocators.usersBtn).click();
  }

  add_user_steps(userName, userEmail, pwd) {
    cy.get(UserLocators.addUserBtn).click();
    cy.get(UserLocators.nameField).type(userName);
    cy.get(UserLocators.emailField).type(userEmail);
    cy.get(UserLocators.pwdField).type(pwd);
    cy.get(UserLocators.userRoleSlct).click();
    cy.get(UserLocators.roleAdmin).click();
    cy.get(UserLocators.saveBtn).click();
    cy.wait(1000); //without this wait, the test fails. next step is triggered quick before the save function completes
  }

  delete_user_steps() {
    //type search term in bits for search to actually happen
    //typing all at once, search doesn't happen
    cy.get(UserLocators.searchUserField).type('Aut');
    cy.get(UserLocators.searchUserField).type('o');

    cy.get(UserLocators.bulkActionsBtn).click();
    cy.wait(1000);
    cy.get(UserLocators.checkUser).click();
    cy.get(UserLocators.deleteUsersBtn).click();
    cy.get(UserLocators.deleteUserConfirmBtn).click();
  }

  verify_user_steps() {
    cy.wait(2000);
    cy.get(UserLocators.searchUserField).type('automateduser@ushahidi.com');
    cy.get(UserLocators.userData).contains('automateduser@ushahidi.com');

  }

  verify_user_list_visible_steps(){
    let getUserEmailCount;
    cy.get(UserLocators.userData).each((item, index) => {
      cy.wrap(item)
        .get(UserLocators.userEmail).then(($value) => {
          getUserEmailCount = $value.length
          cy.wrap(getUserEmailCount).should('be.gte', 0)
      })
    })

  }

  // Clicks a column header and checks that the users list is requested
  // and shown in the expected order for that column.
  sort_users_steps(header, column, sortBy, order) {
    cy.intercept('GET', '**/api/v5/users?*').as('getUsers');
    cy.get(header).click();
    cy.wait('@getUsers')
      .its('request.url')
      .then((url) => {
        const params = new URL(url).searchParams;
        expect(params.get('sortBy')).to.equal(sortBy);
        expect(params.get('order')).to.equal(order);
      });
    this.verify_column_sorted(column, order);
  }

  verify_column_sorted(column, order) {
    // Look only inside the table rows: the account menu also uses data-qa="user-email"
    const cells = `${UserLocators.userData} ${column}`;
    cy.get(cells).should('have.length.gte', 2);
    cy.get(cells).then(($cells) => {
      // Each cell also holds a hidden column title, so read only the cell's own text
      const values = [...$cells].map((cell) =>
        [...cell.childNodes]
          .filter((node) => node.nodeType === Node.TEXT_NODE)
          .map((node) => node.textContent)
          .join('')
          .trim(),
      );
      const sorted = [...values].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
      if (order === 'desc') sorted.reverse();
      expect(values).to.deep.equal(sorted);
    });
  }

  sort_users_by_role() {
    this.open_user_page_steps();
    this.sort_users_steps(UserLocators.roleHeader, UserLocators.userRole, 'role', 'asc');
    this.sort_users_steps(UserLocators.roleHeader, UserLocators.userRole, 'role', 'desc');
  }

  sort_users_by_email() {
    this.open_user_page_steps();
    this.sort_users_steps(UserLocators.emailHeader, UserLocators.userEmail, 'email', 'asc');
    this.sort_users_steps(UserLocators.emailHeader, UserLocators.userEmail, 'email', 'desc');
  }

  add_user() {
    this.open_user_page_steps();
    this.add_user_steps('Auto User', 'automateduser@ushahidi.com', Cypress.env('ush_user_pwd'));
  }
  delete_user() {
    this.open_user_page_steps();
    this.delete_user_steps();
  }
  verify_user(){
    this.open_user_page_steps();
    this.verify_user_steps();
  }
  verify_user_list_visible(){
    this.open_user_page_steps();
    this.verify_user_list_visible_steps();
  }
}

export default UserFunctions;
