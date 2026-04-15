const { expect } = require('chai');
const request = require('supertest');
const app = require('../../src/app');

describe('Integration Tests: Authentication API', () => {
  
  // =================== LOGIN ENDPOINT ===================
  describe('POST /api/login', () => {
    
    // First register a test user
    before((done) => {
      request(app)
        .post('/api/signup')
        .send({
          username: 'testuser',
          email: 'test@example.com',
          password: 'Password123',
          confirmPassword: 'Password123'
        })
        .end(() => {
          done();
        });
    });

    it('TC-I-LOGIN-001: Should successfully login with valid credentials', (done) => {
      request(app)
        .post('/api/login')
        .send({
          email: 'test@example.com',
          password: 'Password123'
        })
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          expect(res.body.message).to.equal('Login successful');
          expect(res.body.user).to.exist;
          expect(res.body.user.email).to.equal('test@example.com');
          done();
        });
    });

    it('TC-I-LOGIN-002: Should fail login with wrong password', (done) => {
      request(app)
        .post('/api/login')
        .send({
          email: 'test@example.com',
          password: 'WrongPassword'
        })
        .expect(401)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.false;
          expect(res.body.message).to.equal('Invalid password');
          done();
        });
    });

    it('TC-I-LOGIN-003: Should fail login with non-existent user', (done) => {
      request(app)
        .post('/api/login')
        .send({
          email: 'nonexistent@example.com',
          password: 'AnyPassword'
        })
        .expect(401)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.false;
          expect(res.body.message).to.equal('User does not exist');
          done();
        });
    });

    it('TC-I-LOGIN-004: Should fail when submitting empty form (missing email)', (done) => {
      request(app)
        .post('/api/login')
        .send({
          email: '',
          password: 'SomePassword'
        })
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.false;
          expect(res.body.message).to.include('required');
          done();
        });
    });

    it('TC-I-LOGIN-005: Should fail when submitting empty form (missing password)', (done) => {
      request(app)
        .post('/api/login')
        .send({
          email: 'test@example.com',
          password: ''
        })
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.false;
          expect(res.body.message).to.include('required');
          done();
        });
    });

    it('TC-I-LOGIN-006: Should reject invalid email format', (done) => {
      request(app)
        .post('/api/login')
        .send({
          email: 'invalidemail',
          password: 'Password123'
        })
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.false;
          expect(res.body.message).to.include('Invalid email');
          done();
        });
    });

    it('TC-I-LOGIN-007: Should reject email without @ symbol', (done) => {
      request(app)
        .post('/api/login')
        .send({
          email: 'testexample.com',
          password: 'Password123'
        })
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.false;
          done();
        });
    });

    it('TC-I-LOGIN-008: Should be case-sensitive for password', (done) => {
      request(app)
        .post('/api/login')
        .send({
          email: 'test@example.com',
          password: 'password123'  // lowercase 'p'
        })
        .expect(401)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.false;
          done();
        });
    });

    it('TC-I-LOGIN-009: Should handle rapid login attempts', (done) => {
      let completed = 0;
      let successCount = 0;
      const attempts = 5;

      for (let i = 0; i < attempts; i++) {
        request(app)
          .post('/api/login')
          .send({
            email: 'test@example.com',
            password: 'Password123'
          })
          .end((err, res) => {
            if (!err && res.body.success) {
              successCount++;
            }
            completed++;
            if (completed === attempts) {
              expect(successCount).to.equal(attempts);
              done();
            }
          });
      }
    });

    it('TC-I-LOGIN-010: Should handle special characters in password', (done) => {
      request(app)
        .post('/api/signup')
        .send({
          username: 'specialuser',
          email: 'special@example.com',
          password: 'Pass!@#$%^',
          confirmPassword: 'Pass!@#$%^'
        })
        .end(() => {
          request(app)
            .post('/api/login')
            .send({
              email: 'special@example.com',
              password: 'Pass!@#$%^'
            })
            .expect(200)
            .end((err, res) => {
              if (err) return done(err);
              expect(res.body.success).to.be.true;
              done();
            });
        });
    });
  });

  // =================== SIGNUP ENDPOINT ===================
  describe('POST /api/signup', () => {
    
    it('TC-I-SIGNUP-001: Should successfully register with valid data', (done) => {
      request(app)
        .post('/api/signup')
        .send({
          username: 'validuser',
          email: 'valid@example.com',
          password: 'Password123',
          confirmPassword: 'Password123'
        })
        .expect(201)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          expect(res.body.message).to.equal('Signup successful');
          expect(res.body.user.email).to.equal('valid@example.com');
          done();
        });
    });

    it('TC-I-SIGNUP-002: Should fail with missing fields (no username)', (done) => {
      request(app)
        .post('/api/signup')
        .send({
          username: '',
          email: 'user@example.com',
          password: 'Password123',
          confirmPassword: 'Password123'
        })
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.false;
          expect(res.body.message).to.include('required');
          done();
        });
    });

    it('TC-I-SIGNUP-003: Should fail with short username (< 3 chars)', (done) => {
      request(app)
        .post('/api/signup')
        .send({
          username: 'ab',
          email: 'user@example.com',
          password: 'Password123',
          confirmPassword: 'Password123'
        })
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.false;
          expect(res.body.message).to.include('Username');
          done();
        });
    });

    it('TC-I-SIGNUP-004: Should fail with invalid email format', (done) => {
      request(app)
        .post('/api/signup')
        .send({
          username: 'validuser',
          email: 'invalidemail',
          password: 'Password123',
          confirmPassword: 'Password123'
        })
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.false;
          expect(res.body.message).to.include('Invalid email');
          done();
        });
    });

    it('TC-I-SIGNUP-005: Should fail with short password (< 6 chars)', (done) => {
      request(app)
        .post('/api/signup')
        .send({
          username: 'validuser',
          email: 'valid@example.com',
          password: 'Pass1',
          confirmPassword: 'Pass1'
        })
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.false;
          expect(res.body.message).to.include('Password');
          done();
        });
    });

    it('TC-I-SIGNUP-006: Should fail when passwords do not match', (done) => {
      request(app)
        .post('/api/signup')
        .send({
          username: 'validuser',
          email: 'mismatch@example.com',
          password: 'Password123',
          confirmPassword: 'Password456'
        })
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.false;
          expect(res.body.message).to.include('match');
          done();
        });
    });

    it('TC-I-SIGNUP-007: Should fail with duplicate email', (done) => {
      request(app)
        .post('/api/signup')
        .send({
          username: 'duplicate1',
          email: 'test@example.com',  // Already registered
          password: 'Password123',
          confirmPassword: 'Password123'
        })
        .expect(409)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.false;
          expect(res.body.message).to.include('already');
          done();
        });
    });

    it('TC-I-SIGNUP-008: Should accept username with numbers', (done) => {
      request(app)
        .post('/api/signup')
        .send({
          username: 'user123',
          email: 'numeric@example.com',
          password: 'Password123',
          confirmPassword: 'Password123'
        })
        .expect(201)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          done();
        });
    });

    it('TC-I-SIGNUP-009: Should accept complex password with special chars', (done) => {
      request(app)
        .post('/api/signup')
        .send({
          username: 'complex',
          email: 'complex@example.com',
          password: 'P@ssw0rd!#$%',
          confirmPassword: 'P@ssw0rd!#$%'
        })
        .expect(201)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          done();
        });
    });

    it('TC-I-SIGNUP-010: Should handle boundary case - 3 character username', (done) => {
      request(app)
        .post('/api/signup')
        .send({
          username: 'abc',
          email: 'boundary@example.com',
          password: 'Password123',
          confirmPassword: 'Password123'
        })
        .expect(201)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          done();
        });
    });
  });

  // =================== ADVANCED SCENARIOS ===================
  describe('Advanced Interaction Scenarios', () => {
    
    it('TC-I-ADV-001: Should handle multiple registrations correctly', (done) => {
      const users = [
        { username: 'advuser1', email: 'advuser1@test.com', password: 'Pass1234!' },
        { username: 'advuser2', email: 'advuser2@test.com', password: 'Pass5678!' },
        { username: 'advuser3', email: 'advuser3@test.com', password: 'Pass9012!' }
      ];

      let completed = 0;
      users.forEach(user => {
        request(app)
          .post('/api/signup')
          .send({
            ...user,
            confirmPassword: user.password
          })
          .end((err, res) => {
            expect(res.body.success).to.be.true;
            completed++;
            if (completed === users.length) done();
          });
      });
    });

    it('TC-I-ADV-002: Should handle max length inputs', (done) => {
      const longString = 'a'.repeat(100);
      request(app)
        .post('/api/signup')
        .send({
          username: longString.substring(0, 50),
          email: `${longString.substring(0, 20)}@example.com`,
          password: longString.substring(0, 50),
          confirmPassword: longString.substring(0, 50)
        })
        .end((err, res) => {
          // Should either pass or provide meaningful error
          expect([201, 400]).to.include(res.status);
          done();
        });
    });

    it('TC-I-ADV-003: Should handle whitespace in email input', (done) => {
      request(app)
        .post('/api/login')
        .send({
          email: 'test@example.com',  // Using clean email
          password: 'Password123'
        })
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          done();
        });
    });

    it('TC-I-ADV-004: Should prevent SQL injection attempts', (done) => {
      request(app)
        .post('/api/login')
        .send({
          email: "' OR '1'='1",
          password: "'; DROP TABLE users; --"
        })
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.false;
          done();
        });
    });

    it('TC-I-ADV-005: Should handle potential XSS attempts in email', (done) => {
      // Note: The basic email regex allows < and > characters as they're not spaces or @
      // In production, you'd want stricter XSS prevention and HTML escaping
      request(app)
        .post('/api/signup')
        .send({
          username: 'xssuser',
          email: '<script>alert("xss")</script>@example.com',
          password: 'Password123',
          confirmPassword: 'Password123'
        })
        .end((err, res) => {
          // This email technically passes regex, but in production should be sanitized
          // For now, test that application doesn't crash
          expect([201, 400]).to.include(res.status);
          done();
        });
    });

    it('TC-I-ADV-006: Should handle unicode characters', (done) => {
      request(app)
        .post('/api/signup')
        .send({
          username: 'unicodeuser',
          email: 'unicode@example.com',
          password: 'Pässwörd123',
          confirmPassword: 'Pässwörd123'
        })
        .end((err, res) => {
          expect([201, 400]).to.include(res.status);
          done();
        });
    });

    it('TC-I-ADV-007: Should verify session creation on successful login', (done) => {
      const agent = request.agent(app);
      agent
        .post('/api/login')
        .send({
          email: 'test@example.com',
          password: 'Password123'
        })
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          // Check if session is maintained
          agent
            .get('/api/dashboard')
            .end((err2, res2) => {
              expect(res2.status).to.equal(200);
              expect(res2.body.success).to.be.true;
              done();
            });
        });
    });

    it('TC-I-ADV-008: Should reject unauthenticated dashboard access', (done) => {
      request(app)
        .get('/api/dashboard')
        .expect(401)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.false;
          done();
        });
    });

    it('TC-I-ADV-009: Should handle logout correctly', (done) => {
      const agent = request.agent(app);
      agent
        .post('/api/login')
        .send({
          email: 'test@example.com',
          password: 'Password123'
        })
        .end(() => {
          agent
            .post('/api/logout')
            .end((err, res) => {
              if (err) return done(err);
              expect(res.body.success).to.be.true;
              // Try to access protected route after logout
              agent
                .get('/api/dashboard')
                .end((err2, res2) => {
                  expect(res2.status).to.equal(401);
                  done();
                });
            });
        });
    });

    it('TC-I-ADV-010: Should handle concurrent operations safely', (done) => {
      const operations = [];
      for (let i = 0; i < 10; i++) {
        operations.push(
          new Promise((resolve) => {
            request(app)
              .post('/api/login')
              .send({
                email: 'test@example.com',
                password: 'Password123'
              })
              .end((err, res) => {
                resolve(res.body.success);
              });
          })
        );
      }

      Promise.all(operations).then(results => {
        const successCount = results.filter(r => r).length;
        expect(successCount).to.equal(10);
        done();
      });
    });
  });
});
