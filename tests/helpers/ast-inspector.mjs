/**
 * AST & Source Code Inspector
 * Uses TypeScript Compiler API and AST traversal to inspect TSX/TS components, props, hooks, imports, and literals.
 */
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

export class AstInspector {
  constructor(filePath) {
    this.filePath = filePath;
    this.sourceCode = fs.readFileSync(filePath, "utf-8");
    this.sourceFile = ts.createSourceFile(
      path.basename(filePath),
      this.sourceCode,
      ts.ScriptTarget.Latest,
      true,
      filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS
    );
  }

  get rawCode() {
    return this.sourceCode;
  }

  /**
   * Finds all JSX Opening or SelfClosing elements matching tagName (e.g. 'Image', 'motion.div', 'video')
   */
  findJsxElements(tagName) {
    const results = [];

    const visit = (node) => {
      if (
        ts.isJsxOpeningElement(node) ||
        ts.isJsxSelfClosingElement(node)
      ) {
        const nameText = node.tagName.getText(this.sourceFile);
        if (!tagName || nameText === tagName) {
          const attributes = {};
          node.attributes.properties.forEach((prop) => {
            if (ts.isJsxAttribute(prop)) {
              const propName = prop.name.getText(this.sourceFile);
              let propValue = true;
              if (prop.initializer) {
                if (ts.isStringLiteral(prop.initializer)) {
                  propValue = prop.initializer.text;
                } else if (ts.isJsxExpression(prop.initializer) && prop.initializer.expression) {
                  propValue = prop.initializer.expression.getText(this.sourceFile);
                }
              }
              attributes[propName] = propValue;
            }
          });

          results.push({
            tagName: nameText,
            attributes,
            node,
            start: node.getStart(this.sourceFile),
            end: node.getEnd(),
            text: node.getText(this.sourceFile)
          });
        }
      }
      ts.forEachChild(node, visit);
    };

    visit(this.sourceFile);
    return results;
  }

  /**
   * Finds all import statements in the file
   */
  findImports() {
    const imports = [];
    const visit = (node) => {
      if (ts.isImportDeclaration(node)) {
        const moduleSpecifier = node.moduleSpecifier.getText(this.sourceFile).replace(/['"]/g, "");
        const namedImports = [];
        let defaultImport = null;

        if (node.importClause) {
          if (node.importClause.name) {
            defaultImport = node.importClause.name.getText(this.sourceFile);
          }
          if (node.importClause.namedBindings) {
            if (ts.isNamedImports(node.importClause.namedBindings)) {
              node.importClause.namedBindings.elements.forEach((el) => {
                namedImports.push(el.name.getText(this.sourceFile));
              });
            }
          }
        }

        imports.push({
          module: moduleSpecifier,
          defaultImport,
          namedImports,
          text: node.getText(this.sourceFile)
        });
      }
      ts.forEachChild(node, visit);
    };
    visit(this.sourceFile);
    return imports;
  }

  /**
   * Checks if an import is present
   */
  hasImport(moduleName, namedImport = null) {
    const imports = this.findImports();
    return imports.some((imp) => {
      const modMatch = imp.module === moduleName || imp.module.includes(moduleName);
      if (!modMatch) return false;
      if (!namedImport) return true;
      return imp.namedImports.includes(namedImport) || imp.defaultImport === namedImport;
    });
  }

  /**
   * Finds function or hook calls (e.g. 'useState', 'useEffect', 'useScroll')
   */
  findFunctionCalls(fnName) {
    const calls = [];
    const visit = (node) => {
      if (ts.isCallExpression(node)) {
        const callerText = node.expression.getText(this.sourceFile);
        if (!fnName || callerText === fnName || callerText.endsWith(`.${fnName}`)) {
          calls.push({
            name: callerText,
            arguments: node.arguments.map((arg) => arg.getText(this.sourceFile)),
            text: node.getText(this.sourceFile)
          });
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(this.sourceFile);
    return calls;
  }

  /**
   * Finds variable / const declarations by identifier
   */
  findVariableDeclarations(identifier) {
    const decls = [];
    const visit = (node) => {
      if (ts.isVariableDeclaration(node)) {
        const name = node.name.getText(this.sourceFile);
        if (!identifier || name === identifier) {
          decls.push({
            name,
            initializer: node.initializer ? node.initializer.getText(this.sourceFile) : null,
            text: node.getText(this.sourceFile)
          });
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(this.sourceFile);
    return decls;
  }

  /**
   * Searches for string literals matching a regular expression
   */
  findStringLiterals(regex) {
    const matches = [];
    const visit = (node) => {
      if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
        if (regex.test(node.text)) {
          matches.push({
            text: node.text,
            node
          });
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(this.sourceFile);
    return matches;
  }

  /**
   * Checks if a raw substring or pattern is in source code
   */
  contains(pattern) {
    if (pattern instanceof RegExp) {
      return pattern.test(this.sourceCode);
    }
    return this.sourceCode.includes(pattern);
  }
}

export function inspectFile(filePath) {
  return new AstInspector(filePath);
}
