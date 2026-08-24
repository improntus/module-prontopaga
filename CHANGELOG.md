CHANGELOG
---------
### 1.0.5 (2026-08-24)
* Compatibility with Adobe Commerce and Magento Open Source 2.4.9
* Fixed `etc/module.xml`: it declared a `schema_version` attribute that does not exist in `module.xsd`, so the file did not validate. The attribute was ignored at runtime and has been removed
* Added the missing `cron_groups.xsd` schema declaration to `etc/cron_groups.xml`
* Moved the inline `<script>` of `view/adminhtml/templates/validate-modal.phtml` to `SecureHtmlRenderer` for Content Security Policy compliance

### 1.0.4 (2025-07-16)
* Compatibility with Adobe Commerce and Magento Open Source 2.4.8-p1

### 1.0.3 (2024-06-10)
* Validate confirm payment method to check if uid is empty and return to failure page.
* Update Label for `specificmethods` configuration field and remove canRestore option.
* Update transactions repository get methods and update persistTransaction to load transaction by entity_id from order.
* Added try catch on `ProntoPagaController` create payment method to catch exceptions and return to failure page.
* Removed extra params on urlPay on create payment controller.

### 1.0.2 (2024-04-23)
* Two observer are created for when the credit memo of the order is generated and the refund is carried out through ProntoPaga.
* Added configuration for the observer on system.xml
* Update validate action from Pronto Paga transaction UI grid.
* Added two new constants on Helper.
* Added new values on config.xml.
* Added new status `refuned`.
* Fix css.
* Rename function `validateOnCheckout` to `localValidation` to avoid confusion.
* Encrypted params ared added to  callbackUrl to validate the request and check the step.

### 1.0.1 (2024-04-12)
* Updated API request methods and remove 'message'.
* Updated JS files and apply improvements by eslint.
* Update UI listing to show request body an response payload parsed by html entity.

### 1.0.0 (2023-10-04)
* Initial version

